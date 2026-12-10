import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function mountScene(target) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.35
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  target.append(renderer.domElement)

  const world = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 40)
  camera.position.set(4.5, 3.2, 8)
  camera.lookAt(0, 1.45, 0)
  const environment = new RoomEnvironment()
  const pmrem = new THREE.PMREMGenerator(renderer)
  world.environment = pmrem.fromScene(environment, 0.04).texture
  environment.dispose()
  pmrem.dispose()

  world.add(new THREE.HemisphereLight(0xf2daff, 0x5b326d, 2.1))
  const key = new THREE.DirectionalLight(0xffc19b, 3.5)
  key.position.set(-3, 6, 4)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.normalBias = 0.025
  world.add(key)
  const rim = new THREE.DirectionalLight(0xb69aff, 3)
  rim.position.set(3, 4, -4)
  world.add(rim)

  const set = new THREE.Group()
  world.add(set)
  const material = (color, roughness = 0.45, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness })
  function add(parent, geometry, paint, x, y, z) {
    const mesh = new THREE.Mesh(geometry, paint)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  function lathe(parent, profile, paint, y = 0) {
    return add(parent, new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 72), paint, 0, y, 0)
  }
  const pad = material(0xa082ed, 0.68)
  lathe(set, [[0, 0], [1.50, 0], [1.56, 0.06], [1.56, 0.40], [1.51, 0.47], [0, 0.47]], pad)
  lathe(set, [[0, 0], [1.21, 0], [1.26, 0.065], [1.24, 0.10], [0, 0.10]], material(0x261d37, 0.32), 0.47)

  const lowerBun = material(0xd97521)
  const bun = material(0xee901f, 0.35)
  lathe(set, [[0, 0], [0.61, 0], [0.80, 0.045], [0.85, 0.12], [0.82, 0.23], [0.67, 0.27], [0, 0.27]], lowerBun, 0.56)
  const steak = material(0x472015, 0.88)
  for (const height of [0.86, 1.03]) {
    const patty = add(set, new THREE.SphereGeometry(0.82, 36, 16), steak, 0, height, 0)
    patty.scale.y = 0.16
    for (let index = 0; index < 17; index++) {
      const angle = index * Math.PI * 2 / 17
      const crust = add(set, new THREE.SphereGeometry(0.095, 8, 6), steak, Math.cos(angle) * 0.76, height + Math.sin(index * 3) * 0.02, Math.sin(angle) * 0.76)
      crust.scale.y = 0.65
    }
    const slice = add(set, new THREE.BoxGeometry(1.19, 0.04, 1.19), material(0xffb71b), 0.01, height + 0.093, 0)
    slice.rotation.y = height
  }
  const lettuce = material(0x7aae27, 0.69)
  const leaves = new THREE.TorusGeometry(0.68, 0.12, 12, 74)
  const positions = leaves.attributes.position
  for (let index = 0; index < positions.count; index++) {
    const angle = Math.atan2(positions.getY(index), positions.getX(index))
    positions.setZ(index, positions.getZ(index) + Math.sin(angle * 11) * 0.063)
  }
  leaves.computeVertexNormals()
  add(set, leaves, lettuce, 0, 1.19, 0).rotation.x = -Math.PI / 2

  lathe(set, [[0, 0], [0.73, 0], [0.83, 0.069], [0.83, 0.17], [0.78, 0.28], [0.67, 0.38], [0.53, 0.45], [0.34, 0.51], [0.16, 0.53], [0, 0.54]], bun, 1.24)
  const seed = material(0xffe6ac, 0.83)
  for (let index = 0; index < 38; index++) {
    const radius = 0.68 * Math.sqrt((index + 0.2) / 38)
    const angle = index * 2.39996
    const y = 1.77 - 0.17 * (radius / 0.68) ** 2.5
    const sesame = add(set, new THREE.SphereGeometry(0.033, 8, 6), seed, radius * Math.cos(angle), y, radius * Math.sin(angle))
    sesame.scale.set(0.65, 0.34, 1.25)
    sesame.rotation.y = angle
  }

  const bell = new THREE.Group()
  set.add(bell)
  const chrome = material(0xe4ddf0, 0.135, 0.96)
  const shell = []
  for (let index = 0; index <= 48; index++) {
    const angle = index / 48 * Math.PI / 2
    shell.push([1.13 * Math.cos(angle), 1.34 * Math.sin(angle)])
  }
  const bellMetal = chrome.clone()
  bellMetal.side = THREE.DoubleSide
  lathe(bell, shell, bellMetal)
  const trim = add(bell, new THREE.TorusGeometry(1.13, 0.065, 12, 72), chrome, 0, 0.045, 0)
  trim.rotation.x = Math.PI / 2
  add(bell, new THREE.CylinderGeometry(0.081, 0.13, 0.16, 24), chrome, 0, 1.37, 0)
  add(bell, new THREE.SphereGeometry(0.137, 24, 16), material(0xc8f73a, 0.27), 0, 1.49, 0)

  const drinks = new THREE.Group()
  drinks.visible = false
  world.add(drinks)
  lathe(drinks, [[0, 0], [1.50, 0], [1.56, 0.06], [1.56, 0.40], [1.51, 0.47], [0, 0.47]], material(0xa082ed, 0.54))
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xf0cedb, metalness: 0.07, roughness: 0.14,
    transparent: true, opacity: 0.19, side: THREE.DoubleSide,
    clearcoat: 1, depthWrite: false,
  })
  const hibiscus = material(0x600c25, 0.29)
  const ice = new THREE.MeshPhysicalMaterial({ color: 0xffd0e3, roughness: 0.16, transparent: true, opacity: 0.72, clearcoat: 1 })
  const mint = material(0x62ac32, 0.55)
  for (const [x, z, scale, tilt] of [[-0.58, -0.22, 1.12, -0.11], [0.55, 0.30, 0.88, 0.12]]) {
    const cup = new THREE.Group()
    cup.position.set(x, 0.47, z)
    cup.scale.setScalar(scale)
    drinks.add(cup)
    const outer = lathe(cup, [[0, 0], [0.29, 0], [0.33, 0.05], [0.44, 1.48], [0.40, 1.48], [0.30, 0.11], [0, 0.11]], glass)
    outer.castShadow = false
    lathe(cup, [[0, 0], [0.30, 0], [0.40, 1.17], [0, 1.17]], hibiscus, 0.11)
    const rim = add(cup, new THREE.TorusGeometry(0.42, 0.019, 10, 64), material(0xffdde9, 0.20, 0.28), 0, 1.48, 0)
    rim.rotation.x = Math.PI / 2
    for (const [ix, iy, iz] of [[-0.17, 1.26, 0.08], [0.12, 1.29, 0.12], [0.03, 1.34, -0.14]]) {
      const cube = add(cup, new THREE.BoxGeometry(0.21, 0.21, 0.21), ice, ix, iy, iz)
      cube.rotation.set(ix * 7, iz * 6, 0.52)
    }
    const straw = add(cup, new THREE.CylinderGeometry(0.024, 0.024, 1.40, 16), material(0xd4ff49, 0.3), 0.22, 1.50, -0.15)
    straw.rotation.z = tilt
    for (const direction of [-1, 1]) {
      const leaf = add(cup, new THREE.SphereGeometry(0.17, 16, 10), mint, direction * 0.10, 1.48, 0.08)
      leaf.scale.set(1, 0.12, 0.48)
      leaf.rotation.set(0.16, direction * 0.7, direction * 0.33)
    }
  }

  const shadow = new THREE.Mesh(new THREE.CircleGeometry(2.6, 64), new THREE.ShadowMaterial({ opacity: 0.26 }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.015
  shadow.receiveShadow = true
  world.add(shadow)

  let progress = 0
  let animation = 0
  function render() { renderer.render(world, camera) }
  function pose(value) {
    progress = value
    bell.position.set(-0.15 * value, 0.58 + 1.71 * value, -0.14 * value)
    bell.rotation.z = value * 0.24
    render()
  }
  function setOpen(open, immediate = false) {
    cancelAnimationFrame(animation)
    const end = Number(open)
    const start = progress
    if (immediate || start === end) { pose(end); return }
    const t0 = performance.now()
    const frame = (time) => {
      const elapsed = Math.min((time - t0) / 600, 1)
      const eased = elapsed * elapsed * (3 - 2 * elapsed)
      pose(start + (end - start) * eased)
      if (elapsed < 1) animation = requestAnimationFrame(frame)
    }
    animation = requestAnimationFrame(frame)
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = target
    if (!width || !height) return
    camera.aspect = width / height
    camera.fov = camera.aspect < 1 ? 41 : 33
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(target)
  let yaw = Math.atan2(4.5, 8)
  let pitch = Math.atan2(3.2 - 1.45, Math.hypot(4.5, 8))
  let subject = 'burger'
  let drag
  let orbitFrame = 0
  let goalYaw = yaw
  let goalPitch = pitch
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

  function positionCamera() {
    const radius = subject === 'bissap' ? 8.15 : 9.35
    const center = subject === 'bissap' ? 1.08 : 1.45
    camera.position.set(radius * Math.cos(pitch) * Math.sin(yaw), center + radius * Math.sin(pitch), radius * Math.cos(pitch) * Math.cos(yaw))
    camera.lookAt(0, center, 0)
    render()
  }
  function easeOrbit() {
    const dx = goalYaw - yaw
    const dy = goalPitch - pitch
    if (Math.abs(dx) + Math.abs(dy) < 0.002) {
      yaw = goalYaw % (Math.PI * 2)
      goalYaw = yaw
      pitch = goalPitch
      orbitFrame = 0
    } else {
      yaw += dx * 0.24
      pitch += dy * 0.24
      orbitFrame = requestAnimationFrame(easeOrbit)
    }
    positionCamera()
  }
  function rotate(dx, dy) {
    goalYaw += dx
    goalPitch = THREE.MathUtils.clamp(goalPitch + dy, -0.12, 1.20)
    if (reducedMotion.matches) {
      cancelAnimationFrame(orbitFrame)
      yaw = goalYaw % (Math.PI * 2)
      goalYaw = yaw
      pitch = goalPitch
      orbitFrame = 0
      positionCamera()
    } else if (!orbitFrame) {
      orbitFrame = requestAnimationFrame(easeOrbit)
    }
  }
  function select(kind) {
    subject = kind
    drinks.visible = kind === 'bissap'
    set.visible = !drinks.visible
    reset()
  }
  function reset() {
    cancelAnimationFrame(orbitFrame)
    orbitFrame = 0
    yaw = goalYaw = Math.atan2(4.5, 8)
    pitch = goalPitch = 0.24
    positionCamera()
  }
  target.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY }
    target.setPointerCapture(event.pointerId)
    target.classList.add('dragging')
  })
  target.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return
    rotate((drag.x - event.clientX) * 0.013, (event.clientY - drag.y) * 0.009)
    drag.x = event.clientX
    drag.y = event.clientY
  })
  target.addEventListener('lostpointercapture', () => {
    drag = undefined
    target.classList.remove('dragging')
  })
  positionCamera()
  pose(0)
  resize()
  return { setOpen, rotate, select, reset }
}
