import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const PLATE = 256 // mm, the Bambu Lab A1's build plate
const DEFAULT_COLOR = '#9a9da1'
export const POSE = -0.35 // radians that a model in the grid rests at
export const TURN = 0.7 // and the furthest it turns to each side

const loaders = {
  stl: async () => new (await import('three/addons/loaders/STLLoader.js')).STLLoader(),
  obj: async () => new (await import('three/addons/loaders/OBJLoader.js')).OBJLoader(),
  '3mf': async () => new (await import('three/addons/loaders/3MFLoader.js')).ThreeMFLoader(),
}

/** A material that changes color at set heights, like a filament swap. */
function filamentMaterial(colors) {
  const [base, ...swaps] = colors.length ? colors : [{ color: DEFAULT_COLOR }]
  const material = new THREE.MeshStandardMaterial({ color: base.color, roughness: 0.48, side: THREE.DoubleSide })
  if (!swaps.length) return material
  material.customProgramCacheKey = () => `swaps-${swaps.length}`
  material.onBeforeCompile = (shader) => {
    shader.uniforms.swapColor = { value: swaps.map((s) => new THREE.Color(s.color)) }
    // A face lying exactly at the swap height still belongs to the color below.
    shader.uniforms.swapHeight = { value: swaps.map((s) => s.above + 0.02) }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vHeight;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvHeight = (modelMatrix * vec4(transformed, 1.0)).z;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying float vHeight;
        uniform vec3 swapColor[${swaps.length}];
        uniform float swapHeight[${swaps.length}];`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        for (int i = 0; i < ${swaps.length}; i++) if (vHeight > swapHeight[i]) diffuseColor.rgb = swapColor[i];`)
  }
  return material
}

/** Loads a model and stands it on the middle of the plate. */
export async function loadModel(file, colors) {
  const type = file.name.split('.').pop().toLowerCase()
  const [loader, response] = await Promise.all([loaders[type](), fetch(file.url)])
  if (!response.ok) throw new Error(`${file.name}: HTTP ${response.status}`)
  const data = type === 'obj' ? await response.text() : await response.arrayBuffer()
  const parsed = loader.parse(data)
  const model = parsed.isBufferGeometry ? new THREE.Mesh(parsed) : parsed

  // 3MF files can carry their own colors; use those unless the README names some.
  const material = type === '3mf' && !colors.length ? null : filamentMaterial(colors)
  model.traverse((part) => {
    if (!part.isMesh) return
    if (material) part.material = material
    if (!part.geometry.attributes.normal) part.geometry.computeVertexNormals()
    part.castShadow = part.receiveShadow = true
  })

  const box = new THREE.Box3().setFromObject(model)
  if (box.isEmpty()) throw new Error(`${file.name} has no shapes in it`)
  const center = box.getCenter(new THREE.Vector3())
  model.position.sub(new THREE.Vector3(center.x, center.y, box.min.z))
  const holder = new THREE.Group()
  holder.add(model)
  return { object: holder, size: box.getSize(new THREE.Vector3()), outline: samplePoints(holder) }
}

/** Up to about 1500 of the model's corners, enough to tell how much room it needs. */
function samplePoints(object) {
  const points = []
  object.updateMatrixWorld(true)
  let total = 0
  object.traverse((part) => { total += part.isMesh ? part.geometry.attributes.position.count : 0 })
  const every = Math.max(1, Math.floor(total / 1500))
  object.traverse((part) => {
    if (!part.isMesh) return
    const { position } = part.geometry.attributes
    for (let i = 0; i < position.count; i += every) {
      points.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(part.matrixWorld))
    }
  })
  return points
}

export function disposeModel({ object }) {
  object.traverse((part) => {
    part.geometry?.dispose()
    for (const m of [part.material].flat()) m?.dispose()
  })
}

export class Viewer {
  constructor({ interactive = false } = {}) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !interactive })
    this.renderer.shadowMap.enabled = true
    this.renderer.toneMapping = THREE.NeutralToneMapping // keeps the filament colors true
    this.canvas = this.renderer.domElement
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(30, 1, 1, 5000)
    this.camera.up.set(0, 0, 1)
    this.target = new THREE.Vector3()

    // Soft light from a plain white room, plus one lamp that casts the shadow.
    const light = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = light.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.42
    this.scene.environmentRotation.x = Math.PI / 2 // the room is built with Y up
    light.dispose()
    this.sun = new THREE.DirectionalLight('#ffffff', 1.7)
    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    this.sun.shadow.normalBias = 0.15
    this.scene.add(this.sun, this.sun.target)

    const lines = []
    for (let at = 0; at <= PLATE / 2; at += 10) {
      for (const p of new Set([at, -at])) lines.push(p, -PLATE / 2, 0, p, PLATE / 2, 0, -PLATE / 2, p, 0, PLATE / 2, p, 0)
    }
    const grid = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(lines, 3))
    this.grid = new THREE.LineSegments(grid, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.09 }))
    this.grid.visible = interactive
    this.scene.add(this.grid)
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({ opacity: 0.55 }))
    this.floor.position.z = -0.05
    this.floor.receiveShadow = true
    this.scene.add(this.floor)

    if (interactive) {
      this.controls = new OrbitControls(this.camera, this.canvas)
      this.controls.maxPolarAngle = Math.PI * 0.95
      this.controls.addEventListener('change', () => this.render())
    }
  }

  resize(width, height, pixelRatio = Math.min(devicePixelRatio, 2)) {
    if (!width || !height) return
    this.renderer.setPixelRatio(pixelRatio)
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
  }

  show(model) {
    if (this.model) this.scene.remove(this.model.object)
    this.model = model
    if (!model) return this.render()
    this.scene.add(model.object)

    const reach = model.size.length() / 2
    this.sun.position.set(-reach * 1.2, -reach * 0.8, reach * 3)
    Object.assign(this.sun.shadow.camera, { left: -reach * 1.5, right: reach * 1.5, top: reach * 1.5, bottom: -reach * 1.5, near: reach * 0.1, far: reach * 8 })
    this.sun.shadow.camera.updateProjectionMatrix()
    this.frame()
  }

  /** Turns the model, as if on a turntable. */
  turn(angle) {
    if (!this.model) return
    this.model.object.rotation.z = angle
    this.render()
  }

  /** Puts the camera where the whole model just fits. */
  frame() {
    if (!this.model) return
    const direction = new THREE.Vector3(0, -1, 0.95).normalize()
    this.target.set(0, 0, this.model.size.z / 2)
    this.camera.position.copy(this.target).add(direction)
    this.camera.lookAt(this.target)
    // The grid draws the same model many times at one shape, so keep the answer.
    const distance = this.controls ? this.fit() : (this.model.distance ??= this.fit())
    this.camera.position.copy(this.target).addScaledVector(direction, distance)
    this.camera.near = distance / 100
    this.camera.far = distance * 20
    this.camera.updateProjectionMatrix()
    if (this.controls) {
      this.controls.target.copy(this.target)
      this.controls.minDistance = distance / 8
      this.controls.maxDistance = distance * 4
      this.controls.update()
    }
    this.render()
  }

  /** How far from the target the camera must be to see the whole model. */
  fit() {
    const toCamera = this.camera.quaternion.clone().invert()
    const tanY = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * (this.controls ? 0.74 : 0.84) // room for the buttons
    const tanX = tanY * this.camera.aspect
    // A model in the grid must fit at every angle it can turn to.
    const angles = this.controls ? [0] : [-TURN, POSE, 0, -POSE, TURN]
    const up = new THREE.Vector3(0, 0, 1)
    const at = new THREE.Vector3()
    let distance = 0
    for (const angle of angles) for (const point of this.model.outline) {
      at.copy(point).sub(this.target).applyAxisAngle(up, angle).applyQuaternion(toCamera)
      distance = Math.max(distance, at.z + Math.abs(at.x) / tanX, at.z + Math.abs(at.y) / tanY)
    }
    return distance
  }

  render() {
    this.renderer.render(this.scene, this.camera)
  }
}
