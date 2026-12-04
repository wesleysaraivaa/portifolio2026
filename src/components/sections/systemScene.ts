import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const copperRoute = [
  [-1.1, .65], [-.44, .65], [-.12, .96], [.66, .96],
  [.97, .65], [1.81, .65], [2.2, .25], [2.65, .25],
  [2.91, 0], [2.91, -.96], [2.53, -1.34], [-1.87, -1.34],
] as const

type Face = { eye: [number, number, number]; target: [number, number, number] }
const shots: [number, Face][] = [
  [0, { eye: [2.1, -3.9, 8.9], target: [-1.53, -.25, 0] }],
  [.23, { eye: [.1, -2.2, 6.0], target: [-2.15, .31, 0] }],
  [.44, { eye: [2.7, -2.3, 6.7], target: [-.75, .53, 0] }],
  [.66, { eye: [2.6, -3.2, 8.6], target: [-.8, -.48, 0] }],
  [.83, { eye: [-.92, -.45, 10.7], target: [-.92, -.46, 0] }],
  [1, { eye: [-.92, -.45, 10.7], target: [-.92, -.46, 0] }],
]
const smooth = (value: number, start: number, end: number) => THREE.MathUtils.smoothstep(value, start, end)

export function mountSystemScene(host: HTMLElement) {
  const compact = host.clientWidth <= 760
  const outline = host.parentElement?.querySelector<SVGPolylineElement>('[data-interface-trace]')
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !compact, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true })
  } catch {
    return
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.2 : 1.65))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.17

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 40)
  const studio = new RoomEnvironment()
  const generator = new THREE.PMREMGenerator(renderer)
  const environment = generator.fromScene(studio, .18)
  scene.environment = environment.texture
  scene.environmentIntensity = .6
  studio.dispose()
  generator.dispose()

  const grain = new Uint8Array(128 * 128 * 4)
  for (let i = 0; i < grain.length; i += 4) {
    const pixel = i / 4
    const value = 177 + ((pixel * 61 ^ (pixel >> 3) * 137) & 63)
    grain.set([value, value, value, 255], i)
  }
  const mask = new THREE.DataTexture(grain, 128, 128, THREE.RGBAFormat)
  mask.wrapS = mask.wrapT = THREE.RepeatWrapping
  mask.repeat.set(4, 4)
  mask.magFilter = THREE.LinearFilter
  mask.minFilter = THREE.LinearMipmapLinearFilter
  mask.generateMipmaps = true
  mask.needsUpdate = true
  const graphite = new THREE.MeshStandardMaterial({ color: 0x131615, roughness: .94, roughnessMap: mask, metalness: .11 })
  const laminate = new THREE.MeshStandardMaterial({ color: 0x171918, roughness: .66, metalness: .15 })
  const ceramic = new THREE.MeshStandardMaterial({ color: 0x383537, roughness: .52, metalness: .28 })
  const nickel = new THREE.MeshPhysicalMaterial({ color: 0xa4a49c, roughness: .37, metalness: .87, anisotropy: .42, clearcoat: .17 })
  const copper = new THREE.MeshStandardMaterial({ color: 0x9d674b, roughness: .43, metalness: .77 })
  const solder = new THREE.MeshStandardMaterial({ color: 0x696763, roughness: .45, metalness: .6 })
  const signal = new THREE.MeshBasicMaterial({ color: 0xfcc69f, transparent: true })
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0xffddbf, transparent: true })

  const bins = new Map<THREE.Group, Map<THREE.Material, THREE.BufferGeometry[]>>()
  function add(group: THREE.Group, material: THREE.Material, geometry: THREE.BufferGeometry) {
    if (!bins.has(group)) bins.set(group, new Map())
    const materials = bins.get(group)!
    if (!materials.has(material)) materials.set(material, [])
    materials.get(material)!.push(geometry)
  }
  function box(group: THREE.Group, material: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
    add(group, material, new THREE.BoxGeometry(w, h, d).translate(x, y, z))
  }
  function plate(group: THREE.Group, material: THREE.Material, w: number, h: number, depth: number, radius: number, z = 0) {
    const x = -w / 2
    const y = -h / 2
    const shape = new THREE.Shape()
    shape.moveTo(x + radius, y)
    shape.lineTo(-x - radius, y)
    shape.quadraticCurveTo(-x, y, -x, y + radius)
    shape.lineTo(-x, -y - radius)
    shape.quadraticCurveTo(-x, -y, -x - radius, -y)
    shape.lineTo(x + radius, -y)
    shape.quadraticCurveTo(x, -y, x, -y - radius)
    shape.lineTo(x, y + radius)
    shape.quadraticCurveTo(x, y, x + radius, y)
    const bevel = Math.min(radius * .3, depth * .3)
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 4 })
    // Extruded plates carry UVs and normals like the other batches.
    add(group, material, geometry.translate(0, 0, z))
  }

  const board = new THREE.Group()
  scene.add(board)
  plate(board, laminate, 7.6, 5.12, .14, .19, -.18)
  plate(board, graphite, 7.53, 5.05, .05, .17, -.044)
  for (const x of [-3.47, 3.48]) {
    for (const y of [-2.25, 2.25]) {
      add(board, solder, new THREE.RingGeometry(.072, .151, 24).translate(x, y, .029))
      add(board, laminate, new THREE.CircleGeometry(.075, 20).translate(x, y, .03))
    }
  }
  const socket: [number, number] = [-1.08, .73]
  box(board, laminate, ...socket, .048, 1.54, 1.4, .115)
  for (const x of [-1.82, -.34]) box(board, nickel, x, .73, .106, .075, 1.39, .065)
  for (const y of [.06, 1.4]) box(board, solder, -1.08, y, .105, 1.43, .063, .065)
  const stride = compact ? 2 : 1
  for (let row = 0; row < 16; row += stride) {
    for (let col = 0; col < 18; col += stride) {
      box(board, copper, -1.66 + col * .068, .19 + row * .07, .122, .025, .022, .014)
    }
  }
  const locks: { hinge: THREE.Group; side: number }[] = []
  for (const x of [.75, 1.19]) {
    box(board, laminate, x, 1.29, .093, .16, 1.74, .18)
    box(board, copper, x, 1.28, .189, .024, 1.53, .013)
    for (const side of [-1, 1]) {
      const hinge = new THREE.Group()
      hinge.position.set(x, 1.29 + side * .85, .11)
      box(hinge, nickel, 0, side * .034, .03, .18, .11, .19)
      board.add(hinge)
      locks.push({ hinge, side })
    }
  }
  box(board, laminate, 2.79, .31, .085, .27, .46, .16)
  box(board, copper, 2.65, .31, .151, .04, .32, .046)
  add(board, solder, new THREE.RingGeometry(.045, .1, 24).translate(1.48, .31, .028))
  box(board, laminate, .34, -1.06, .07, 3.16, .16, .14)
  box(board, copper, .29, -1.06, .143, 2.94, .023, .013)

  for (let i = 0; i < 9; i += 1) {
    const x = -2.99 + i * .23
    box(board, ceramic, x, 1.95, .14, .17, .29, .27)
    box(board, solder, x, 1.95, .29, .17, .29, .022)
  }
  for (let i = 0; i < 7; i += 1) {
    box(board, nickel, -3.5, -1.65 + i * .38, .20, .38, .29, .39)
    box(board, laminate, -3.68, -1.65 + i * .38, .20, .039, .19, .22)
  }
  for (const [x, y] of [[-2.62, .52], [-2.04, -1.3], [2.45, 1.72], [2.81, -.61], [2.78, -1.54], [-.06, -1.92]]) {
    box(board, ceramic, x, y, .08, .36, .34, .15)
    for (let i = 0; i < 7; i += 1) {
      for (const side of [-1, 1]) box(board, solder, x + side * .205, y - .13 + .044 * i, .025, .077, .02, .02)
    }
  }
  for (let i = 0; i < 46; i += stride) {
    const x = -2.94 + i * .127
    const y = -1.87 + (i % 5) * .069
    box(board, solder, x, y, .039, .065, .042, .023)
    box(board, ceramic, x, y, .052, .04, .035, .026)
  }
  for (let i = 0; i < 14; i += stride) {
    const x = -3.07 + (i % 7) * .16
    const y = .78 + Math.floor(i / 7) * .24
    add(board, solder, new THREE.RingGeometry(.022, .044, 12).translate(x, y, .032))
  }
  function track(points: readonly (readonly [number, number])[], material: THREE.Material, radius: number, height: number) {
    const vectors = points.map(([x, y]) => new THREE.Vector3(x, y, height))
    const path = new THREE.CurvePath<THREE.Vector3>()
    for (let i = 1; i < vectors.length; i += 1) path.add(new THREE.LineCurve3(vectors[i - 1], vectors[i]))
    add(board, material, new THREE.TubeGeometry(path, points.length * 5, radius, 4, false))
    return path
  }
  for (let i = 0; i < (compact ? 13 : 26); i += 1) {
    const spread = i * (compact ? .095 : .045)
    const x = -3.11 + spread
    const y = -2.05 + spread * .52
    track([[x, y], [x + .54, y + .54], [-1.89 + spread, y + .54], [-1.56 + spread, -.46], [-1.56 + spread, -.17]], solder, .007, .023)
    track([[.03 + spread, 2.13], [.03 + spread, 1.82], [.39 + spread, 1.46], [.39 + spread, .5], [.82 + spread, .07], [1.21 + spread, .07]], copper, .006, .024)
    track([[2.85, 1.46 - spread], [2.38, 1.46 - spread], [1.99, 1.07 - spread], [1.99, -.57 - spread]], solder, .006, .023)
    add(board, copper, new THREE.RingGeometry(.008, .02, 8).translate(x, y, .025))
  }
  track(copperRoute, copper, .019, .034)
  const route = track(copperRoute, signal, .022, .049)

  const cpu = new THREE.Group()
  plate(cpu, ceramic, 1.27, 1.19, .08, .065)
  plate(cpu, nickel, 1.09, .99, .093, .10, .08)
  for (const side of [-1, 1]) box(cpu, solder, .42 * side, .43, .182, .15, .015, .006)
  const memory = new THREE.Group()
  for (const x of [-.22, .22]) {
    box(memory, graphite, x, 0, .27, .079, 1.59, .54)
    box(memory, copper, x, 0, .039, .083, 1.47, .078)
    box(memory, nickel, x, 0, .54, .107, 1.53, .087)
    for (let i = 0; i < 5; i += 1) box(memory, ceramic, x + .051, -.57 + i * .27, .32, .036, .192, .23)
  }
  const ssd = new THREE.Group()
  box(ssd, graphite, -.68, 0, .036, 1.38, .32, .072)
  box(ssd, copper, -.04, 0, .009, .13, .29, .022)
  for (const x of [-1.04, -.68, -.37]) box(ssd, ceramic, x, 0, .083, .24, .24, .077)
  box(ssd, nickel, -.69, 0, .139, 1.04, .29, .046)
  const expansion = new THREE.Group()
  box(expansion, graphite, 0, 0, .265, 2.48, .09, .53)
  box(expansion, copper, .07, 0, .046, 2.05, .095, .092)
  box(expansion, nickel, -.63, 0, .52, 1.06, .23, .12)
  for (let i = 0; i < 12; i += 1) box(expansion, solder, -.99 + i * .168, -.073, .30, .071, .08, .33)

  for (const [group, materials] of bins) {
    for (const [material, pieces] of materials) {
      const expanded = pieces.map((piece) => piece.index ? piece.toNonIndexed() : piece)
      const merged = mergeGeometries(expanded)
      group.add(new THREE.Mesh(merged, material))
      expanded.forEach((geometry, index) => { if (geometry !== pieces[index]) geometry.dispose() })
      pieces.forEach((geometry) => geometry.dispose())
    }
  }
  bins.clear()
  scene.add(cpu, memory, ssd, expansion)
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(.04, 12, 8), pulseMaterial)
  scene.add(pulse)

  const key = new THREE.DirectionalLight(0xffead8, 3.3)
  key.position.set(-2, 5, 6)
  const rim = new THREE.DirectionalLight(0xe2e8ed, 2.1)
  rim.position.set(5, 1, 3)
  scene.add(key, rim, new THREE.HemisphereLight(0xb8c3c4, 0x382b25, 1.3))
  host.append(renderer.domElement)

  const eye = new THREE.Vector3()
  const target = new THREE.Vector3()
  const endpoint = new THREE.Vector3()
  const projected = new THREE.Vector3()
  const projectedTrace = copperRoute.map(([x, y]) => new THREE.Vector3(x, y, .049))
  let progress = 0
  let aspect = 1
  let lost = false

  function draw(value: number) {
    progress = value
    if (lost) return
    const next = Math.max(1, shots.findIndex(([at]) => at >= value))
    const [start, first] = shots[next - 1]
    const [end, last] = shots[next]
    const move = smooth(value, start, end)
    eye.set(...first.eye).lerp(endpoint.set(...last.eye), move)
    target.set(...first.target).lerp(endpoint.set(...last.target), move)
    if (aspect < 1) {
      const topView = smooth(value, .65, .83)
      eye.x -= target.x
      eye.z += 3.9
      target.x = -.11
      target.y -= 1.48 - topView * .36
    }
    camera.position.copy(eye)
    camera.lookAt(target)
    camera.updateMatrixWorld()

    const seatCpu = smooth(value, .14, .30)
    const seatMemory = smooth(value, .31, .44)
    const insertDrive = smooth(value, .43, .51)
    const closeDrive = smooth(value, .51, .58)
    const seatExpansion = smooth(value, .57, .69)
    cpu.visible = value >= .14
    cpu.position.set(-1.08 - (1 - seatCpu) * .61, .73 + (1 - seatCpu) * .34, .11 + (1 - seatCpu) * 2.05)
    cpu.rotation.set((1 - seatCpu) * -.30, (1 - seatCpu) * .18, (1 - seatCpu) * -.21)
    memory.visible = value >= .31
    memory.position.set(.97, 1.28 + (1 - seatMemory) * .76, .15 + (1 - seatMemory) * 2)
    memory.rotation.y = (1 - seatMemory) * -.3
    for (const { hinge, side } of locks) hinge.rotation.x = side * .58 * (1 - smooth(value, .40, .46))
    ssd.visible = value >= .43
    ssd.position.set(2.68 - (1 - insertDrive) * 1.38, .31 + (1 - insertDrive) * .44, .045 + (1 - closeDrive) * .116)
    ssd.rotation.y = (1 - closeDrive) * .49
    expansion.visible = value >= .57
    expansion.position.set(.34 + (1 - seatExpansion) * 1.17, -1.06 - (1 - seatExpansion) * .55, .114 + (1 - seatExpansion) * 1.56)
    expansion.rotation.y = (1 - seatExpansion) * .29

    const ignition = smooth(value, .69, .83)
    const handoff = smooth(value, .82, .92)
    signal.opacity = ignition * (1 - handoff)
    pulse.visible = value > .69 && value < .86
    pulseMaterial.opacity = Math.sin(ignition * Math.PI)
    route.getPoint(ignition, pulse.position)
    key.intensity = 3.3 + ignition * .67
    renderer.domElement.style.opacity = String(1 - handoff)

    if (outline && value > .75) {
      const morph = smooth(value, .85, .98)
      const narrow = host.clientWidth <= 760
      const x = narrow ? 105 : 506
      const y = narrow ? 170 : 228
      const width = narrow ? 790 : 383
      const height = narrow ? 275 : 445
      const corners = [[0, .17], [0, 0], [.17, 0], [.4, 0], [.6, 0], [1, 0], [1, .17], [1, .5], [1, 1], [.82, 1], [.51, 1], [0, 1]]
      outline.setAttribute('points', projectedTrace.map((point, index) => {
        projected.copy(point).project(camera)
        const [u, v] = corners[index]
        return [
          THREE.MathUtils.lerp((projected.x + 1) * 500, x + width * u, morph),
          THREE.MathUtils.lerp((1 - projected.y) * 500, y + height * v, morph),
        ].join(',')
      }).join(' '))
    }
    if (value < .93) renderer.render(scene, camera)
  }
  function resize() {
    const { clientWidth, clientHeight } = host
    aspect = clientWidth / Math.max(1, clientHeight)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    renderer.setSize(clientWidth, clientHeight, false)
    draw(progress)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  const lose = (event: Event) => { event.preventDefault(); lost = true; delete host.dataset.ready }
  const restore = () => { lost = false; resize(); host.dataset.ready = 'true' }
  renderer.domElement.addEventListener('webglcontextlost', lose)
  renderer.domElement.addEventListener('webglcontextrestored', restore)
  resize()
  host.dataset.ready = 'true'
  return {
    draw,
    dispose() {
      observer.disconnect()
      renderer.domElement.removeEventListener('webglcontextlost', lose)
      renderer.domElement.removeEventListener('webglcontextrestored', restore)
      scene.traverse((item) => { if (item instanceof THREE.Mesh) item.geometry.dispose() })
      for (const material of [graphite, laminate, ceramic, nickel, copper, solder, signal, pulseMaterial]) material.dispose()
      environment.dispose()
      mask.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      outline?.removeAttribute('points')
      delete host.dataset.ready
    },
  }
}
