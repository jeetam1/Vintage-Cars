import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { makeHills, makeLanterns, makeSky, makeTrees, paint, paperGrain, towards } from './scenery'

const MODEL_URL = '/video1-hd.glb'
const MODEL_BYTES = 21580548 // used for the loading bar if the server does not send a size

// label, camera position, point looked at, narrowest width/height ratio the view needs
export const VIEWS = [
  { label: 'Whole car', from: [-3.4, 0.92, 3.3], at: [0, -0.02, 0], fit: 1.42 },
  { label: 'Lamps', from: [-2.65, 0.62, 0.98], at: [-1.25, 0.19, 0.01], fit: 1.25 },
  { label: 'Weave', from: [-0.86, 0.8, -0.5], at: [-0.6, 0.42, -0.1], fit: 0.8 },
  { label: 'Mascot', from: [-1.62, 0.72, 0.44], at: [-1.04, 0.545, 0.01], fit: 0.9 },
  { label: 'Dashboard', from: [0.7, 0.9, -0.06], at: [-0.07, 0.43, 0], fit: 1.3 },
  { label: 'Toolbox', from: [-0.1, 0.52, 1.85], at: [0.08, 0.17, 0.45], fit: 1.2 },
  { label: 'Wheel', from: [-1.85, 0.16, 1.78], at: [-1.31, 0, 0.55], fit: 1 },
  { label: 'Tail', from: [2.9, 0.88, -1.45], at: [1.12, 0.17, 0], fit: 1.3 },
]

// Where the camera waits while the car drives towards it
const ROADSIDE = { from: [-5.4, 0.5, 0.35], at: [0, 0.16, 0], fit: 1 }

// zenith, mid, horizon = the sky from overhead down to the haze the car comes out of.
// orb = the sun or moon in the sky, at [azimuth, elevation] degrees; glow = the light round it; back = the rim light it throws on the car.
// hills = the paper hills, nearest first. sun = the key light.
// lamps = glow left in the headlamps once the car has stopped; farLamps = their glow while the car is far off.
export const THEMES = {
  dusk: {
    zenith: 0x2c2442, mid: 0x9a5f75, horizon: 0xf0b78e, glow: 0xff9a52,
    orb: 0xfff2d6, orbAt: [-24, 4.2], orbSize: 0.03,
    clouds: 0.85, cloudLit: 0xffc79c, cloudShade: 0x8e5d7a, stars: 0,
    hills: [0x7b4c63, 0x9d6071, 0xc07c80, 0xdb9b8b], rim: 0xffd6a6, rimPower: 0.85,
    ground: 0x7a5c5a, road: 0xb89d85, env: 0.66, sun: 0xffe6cc, sunPower: 2.1,
    back: 0xff9d5c, backPower: 2.2, hemiSky: 0x8c6a9a, hemiGround: 0x6a4a48, hemi: 0.45,
    lamps: 0.3, farLamps: 1, lanterns: 0.85,
  },
  night: {
    zenith: 0x04050d, mid: 0x151936, horizon: 0x2f3152, glow: 0x5867a6,
    orb: 0xf1f3ff, orbAt: [-29, 8], orbSize: 0.022,
    clouds: 0.45, cloudLit: 0x5d6390, cloudShade: 0x1a1c33, stars: 1,
    hills: [0x121324, 0x191b31, 0x20233d, 0x282b49], rim: 0x9aa6e6, rimPower: 0.5,
    ground: 0x1f1e2b, road: 0x5c5464, env: 0.32, sun: 0xc8d0ff, sunPower: 1.2,
    back: 0x8ea2ff, backPower: 1.4, hemiSky: 0x3a4478, hemiGround: 0x1b1922, hemi: 0.35,
    lamps: 0.85, farLamps: 1, lanterns: 1,
  },
  daylight: {
    zenith: 0x4a82b8, mid: 0x93bbd8, horizon: 0xdde9ee, glow: 0xfff1d4,
    orb: 0xffffff, orbAt: [-40, 36], orbSize: 0.03,
    clouds: 0.75, cloudLit: 0xffffff, cloudShade: 0xc6d3df, stars: 0,
    hills: [0x5f8578, 0x7b9d92, 0x9cb8b0, 0xbdd1cc], rim: 0xffffff, rimPower: 0.35,
    ground: 0x8d977a, road: 0xcdbfa8, env: 0.86, sun: 0xfff6e8, sunPower: 2.4,
    back: 0xfff0d8, backPower: 0.7, hemiSky: 0xbad3ea, hemiGround: 0x8c8a6c, hemi: 0.4,
    lamps: 0, farLamps: 0.5, lanterns: 0,
  },
}

const START_X = 46 // how far away the car starts
const DRIVE_SECONDS = 4.4
const SWING_FROM = 2.9 // the camera starts to move round while the car is still braking
const SWING_SECONDS = 2.4
// Once the car has stopped, the camera visits every view in turn and comes back to the whole car
const TOUR_MOVE = 1 // seconds from one view to the next
const TOUR_HOLD = 0.8 // seconds it rests on each
const WHEEL_RADIUS = 0.304
const GROUND_Y = -0.304

const { clamp, lerp, smoothstep } = THREE.MathUtils
const easeInOut = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)

// A long road of rolled paper pipes, laid side by side like the ones the car is made from
function makeRoad() {
  const r = 0.029
  const step = 0.059
  const count = Math.round((START_X + 24) / step)
  const print = paint(512, 64, (g) => {
    g.fillStyle = '#fff'
    g.fillRect(0, 0, 512, 64)
    g.fillStyle = 'rgba(40,34,36,.22)'
    for (let y = 5; y < 64; y += 8) {
      for (let x = (y * 37) % 30; x < 512; ) {
        const w = 5 + ((x * 13 + y * 7) % 19)
        if ((x * 7 + y * 3) % 11 > 2) g.fillRect(x, y, w, 2.4)
        x += w + 4
      }
    }
  })
  print.wrapS = print.wrapT = THREE.RepeatWrapping
  print.rotation = Math.PI / 2
  print.repeat.set(1, 4)
  print.anisotropy = 8
  const geometry = new THREE.CylinderGeometry(r, r, 2.9, 8, 1)
  geometry.rotateX(Math.PI / 2)
  const road = new THREE.InstancedMesh(
    geometry,
    new THREE.MeshStandardMaterial({ map: print, roughness: 0.92 }),
    count,
  )
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const tint = new THREE.Color()
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < count; i++) {
    q.setFromEuler(new THREE.Euler(0, (rnd() - 0.5) * 0.006, rnd() * 6.283))
    m.compose(
      new THREE.Vector3(-22 + i * step, GROUND_Y - r + (rnd() - 0.5) * 0.004, (rnd() - 0.5) * 0.05),
      q,
      new THREE.Vector3(1, 1, 1),
    )
    road.setMatrixAt(i, m)
    const v = 0.86 + rnd() * 0.14
    road.setColorAt(i, tint.setRGB(v, v * 0.985, v * 0.96))
  }
  road.receiveShadow = true
  road.frustumCulled = false
  return road
}

export function createCarScene(host, { onProgress, onPhase, onView, onZoomed, onTurning, onTouring }) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // phones and tablets: a lighter shadow map, so the drive keeps its full sharpness
  const handheld = window.matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 768
  const canvas = document.createElement('canvas')
  canvas.tabIndex = 0
  canvas.setAttribute('role', 'img')
  canvas.setAttribute(
    'aria-label',
    '3D model of the vintage paper car. Drag or use the arrow keys to turn it. Scroll, pinch or press plus and minus to zoom.',
  )
  host.append(canvas)

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  } catch (error) {
    canvas.remove()
    throw error
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 120)
  const controls = new OrbitControls(camera, canvas)
  canvas.style.touchAction = 'pan-y' // a finger moving up or down still scrolls the page

  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const envTarget = pmrem.fromScene(room, 0.03)
  scene.environment = envTarget.texture
  scene.fog = new THREE.Fog(0xffffff, 8, 40)

  // Sky: a dome that meets the haze at the horizon
  const sky = makeSky()
  const dome = sky.mesh
  scene.add(dome)

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ roughness: 1, map: paperGrain() }),
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.y = GROUND_Y - 0.045
  ground.receiveShadow = true
  scene.add(ground)

  const road = makeRoad()
  scene.add(road)

  // Light from the whole sky, and a rim of light from the sun or moon behind the car
  const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0)
  const back = new THREE.DirectionalLight(0xffffff, 0)
  scene.add(hemi, back)

  // Everything that travels with the car
  const rig = new THREE.Group()
  const sprung = new THREE.Group() // body: dips a little when the car brakes
  const wheels = []
  rig.add(sprung)
  scene.add(rig)

  const sun = new THREE.DirectionalLight(0xffffff, 2)
  sun.position.set(-2.6, 4.2, 3)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(handheld ? 2048 : 4096)
  Object.assign(sun.shadow.camera, { left: -2.1, right: 2.1, top: 1.5, bottom: -1.5, near: 2, far: 9 })
  sun.shadow.normalBias = 0.006
  sun.shadow.bias = -0.0004
  sun.shadow.radius = 2.5
  rig.add(sun, sun.target)

  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(3.7, 1.9),
    new THREE.MeshBasicMaterial({
      map: paint(512, 256, (g) => {
        const blob = (x, y, rx, ry, a) => {
          g.save()
          g.translate(x, y)
          g.scale(rx, ry)
          const f = g.createRadialGradient(0, 0, 0, 0, 0, 1)
          f.addColorStop(0, `rgba(22,16,18,${a})`)
          f.addColorStop(0.55, `rgba(22,16,18,${a * 0.55})`)
          f.addColorStop(1, 'rgba(22,16,18,0)')
          g.fillStyle = f
          g.fillRect(-1, -1, 2, 2)
          g.restore()
        }
        blob(256, 128, 240, 112, 0.62)
        for (const x of [74, 408]) for (const y of [57, 199]) blob(x, y, 46, 24, 0.7)
      }),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
  )
  contact.rotation.x = -Math.PI / 2
  contact.position.y = GROUND_Y + 0.004
  rig.add(contact)

  // Headlamps: the first thing seen of the car, far off in the haze
  const glowMap = paint(128, 128, (g) => {
    const f = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    f.addColorStop(0, 'rgba(255,250,235,1)')
    f.addColorStop(0.12, 'rgba(255,236,196,.85)')
    f.addColorStop(0.4, 'rgba(255,212,140,.22)')
    f.addColorStop(1, 'rgba(255,200,120,0)')
    g.fillStyle = f
    g.fillRect(0, 0, 128, 128)
  })
  const glows = [-0.372, 0.372].map((z) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowMap,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    )
    s.position.set(-1.34, 0.345, z)
    sprung.add(s)
    return s
  })
  const beam = new THREE.SpotLight(0xffe2ae, 0, 16, 0.42, 0.9, 1.1)
  beam.position.set(-1.35, 0.36, 0)
  beam.target.position.set(-6, -0.5, 0)
  rig.add(beam, beam.target)

  // The land round the road: hills on the horizon, groves of trees, lanterns. None of it is ever close to the camera.
  const scenery = new THREE.Group()
  const hills = makeHills(GROUND_Y)
  const lanterns = makeLanterns(GROUND_Y, glowMap)
  // trees keep away from the space the camera orbits in, and from the roadside spot it waits at
  scenery.add(hills.group, makeTrees(GROUND_Y, [[0, 0, 13], [ROADSIDE.from[0], ROADSIDE.from[2], 11]]), lanterns.group)
  scene.add(scenery)

  controls.enableDamping = !calm
  controls.dampingFactor = 0.08
  controls.enablePan = false
  controls.minDistance = 0.14
  controls.maxPolarAngle = Math.PI * 0.53
  controls.zoomToCursor = true
  controls.autoRotateSpeed = 0.7
  controls.enabled = false

  let theme = THEMES.night
  let phase = 'loading'
  let turning = !calm
  let width = 1
  let height = 1
  let need = 3 // frames still to draw; 0 = nothing on screen is changing
  let tween = null
  let drive = null
  let tour = null // { stop, wait }: the view the tour is on, and how long it still rests there
  let car = null
  let view = 0
  let zoomed = false
  let progress = 0
  let dead = false
  let onScreen = true
  // Pixels drawn per screen point: all the screen has (up to 2) whenever the picture is still.
  // While it moves, a device that can't keep up draws fewer, never under 1, and more again once it can.
  const sharpest = Math.min(window.devicePixelRatio || 1, 2)
  const coarsest = Math.min(sharpest, 1)
  let ratio = sharpest
  let moveRatio = sharpest
  let held = false // a finger or the mouse is turning the car
  const spring = { angle: 0, speed: 0 }
  const abort = new AbortController()
  const wake = (n = 3) => {
    need = Math.max(need, n)
  }

  const setPhase = (p) => {
    phase = p
    onPhase(p)
  }
  const setView = (i) => {
    if (view !== i) onView(i)
    view = i
  }
  const setTurning = (on) => {
    turning = on
    controls.autoRotate = on && phase === 'ready' && !tween && !tour
    onTurning(on)
    wake()
  }

  function aim({ from, at, fit }) {
    const to = new THREE.Vector3(...at)
    const offset = new THREE.Vector3(...from).sub(to)
    offset.multiplyScalar(Math.max(1, fit / camera.aspect))
    return { to, orbit: new THREE.Spherical().setFromVector3(offset) }
  }

  function place({ to, orbit }) {
    controls.target.copy(to)
    camera.position.setFromSpherical(orbit).add(to)
    camera.lookAt(to)
  }

  function here() {
    return {
      to: controls.target.clone(),
      orbit: new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)),
    }
  }

  function between(a, b, k) {
    const turn = b.orbit.theta - a.orbit.theta
    const shortest = Math.atan2(Math.sin(turn), Math.cos(turn))
    return {
      to: a.to.clone().lerp(b.to, k),
      orbit: new THREE.Spherical(
        Math.exp(lerp(Math.log(a.orbit.radius), Math.log(b.orbit.radius), k)),
        lerp(a.orbit.phi, b.orbit.phi, k),
        a.orbit.theta + shortest * k,
      ),
    }
  }

  function putCar(x) {
    rig.position.x = x
    for (const w of wheels) w.rotation.z = -x / WHEEL_RADIUS
    // lamps look large and bright far away and settle once the car is close
    const far = smoothstep(x, 1, 16)
    const distance = camera.position.distanceTo(rig.position)
    const lit = phase === 'loading' ? 0.2 + progress * 0.55 : 1
    for (const g of glows) {
      g.scale.setScalar(0.34 + distance * 0.062 * Math.max(far, 0.12))
      g.material.opacity = lerp(theme.lamps, theme.farLamps, far) * lit
      g.visible = g.material.opacity > 0.01
      g.material.depthTest = far < 0.15 // far off, the road must not cut the glow in half
    }
    beam.intensity = (theme.lamps > 0.5 ? 26 : 9) * lerp(theme.lamps, 1, far) * (phase === 'loading' ? 0 : 1)
    if (x < 18) renderer.shadowMap.needsUpdate = true
  }

  function arrive(thenTour = false) {
    drive = null
    tween = null
    spring.angle = spring.speed = 0
    sprung.rotation.z = 0
    putCar(0)
    controls.enabled = true
    setPhase('ready')
    setView(0)
    if (thenTour) {
      tour = { stop: 0, wait: 0.4 }
      controls.autoRotate = false
      onTouring(true)
    } else {
      controls.autoRotate = turning
    }
    wake()
  }

  function stopTour() {
    if (!tour) return
    tour = null
    onTouring(false)
  }

  function startDrive() {
    if (!car) return
    stopTour()
    tween = null
    controls.autoRotate = false
    controls.enabled = false
    spring.angle = spring.speed = 0
    drive = { t: 0, from: aim(ROADSIDE) }
    place(drive.from)
    setPhase('driving')
    setView(0)
    putCar(START_X)
    renderer.shadowMap.needsUpdate = true // or the shadow of the stopped car stays on the road
    wake()
  }

  // Skips the drive, or the tour of the views
  function skip() {
    if (drive) {
      place(aim(VIEWS[0]))
      arrive()
    } else if (tour) {
      stopTour()
      go(0)
    }
  }

  function stepDrive(dt) {
    const before = drive.t
    drive.t += dt
    const s = Math.min(1, drive.t / DRIVE_SECONDS)
    const x = START_X * (1 - s) ** 2.5
    putCar(x)
    // the body leans forward under braking, then settles back on its springs
    const braking = s < 1 && s > 0.35 ? smoothstep(s, 0.35, 0.75) * (1 - smoothstep(s, 0.985, 1)) : 0
    for (let left = Math.min(dt, 0.1); left > 0; left -= 0.008) {
      const h = Math.min(left, 0.008)
      spring.speed += ((braking * 0.021 - spring.angle) * 120 - spring.speed * 7) * h
      spring.angle += spring.speed * h
    }
    sprung.rotation.z = spring.angle
    const k = clamp((drive.t - SWING_FROM) / SWING_SECONDS, 0, 1)
    place(between(drive.from, aim(VIEWS[0]), easeInOut(k)))
    if (k >= 1 && before > 0) arrive(true)
  }

  function go(i) {
    if (phase !== 'ready') return
    stopTour()
    controls.autoRotate = false
    setView(i)
    if (i !== 0 && turning) setTurning(false)
    const goal = aim(VIEWS[i])
    if (calm) {
      place(goal)
      controls.update()
    } else {
      tween = { a: here(), b: goal, t: 0 }
    }
    wake()
  }

  function setTheme(name) {
    theme = THEMES[name] || THEMES.dusk
    sky.set(theme)
    hills.set(theme)
    lanterns.set(theme)
    hemi.color.setHex(theme.hemiSky)
    hemi.groundColor.setHex(theme.hemiGround)
    hemi.intensity = theme.hemi
    back.color.setHex(theme.back)
    back.intensity = theme.backPower
    towards(theme.orbAt, back.position).multiplyScalar(12)
    scene.fog.color.setHex(theme.horizon)
    ground.material.color.setHex(theme.ground)
    road.material.color.setHex(theme.road)
    scene.environmentIntensity = theme.env
    sun.color.setHex(theme.sun)
    sun.intensity = theme.sunPower
    putCar(rig.position.x)
    wake()
  }

  function resize() {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    width = w
    height = h
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const whole = aim(VIEWS[0])
    controls.maxDistance = whole.orbit.radius * 1.3
    // the haze starts behind the car, so the car itself is always clear
    scene.fog.near = whole.orbit.radius * 1.35 + 2
    scene.fog.far = scene.fog.near + 26
    if (phase === 'loading') place(aim(ROADSIDE))
    else if (drive) drive.from = aim(ROADSIDE)
    else if (view === 0 && !zoomed) place(whole)
    // a new size wipes the canvas: draw again at once, or it shows black until the next frame
    draw()
    wake()
  }

  function draw() {
    dome.position.copy(camera.position)
    lanterns.update(camera, scene.fog)
    // the near limit follows the zoom, so the car is never cut open when you come close
    camera.near = clamp(camera.position.distanceTo(controls.target) * 0.04, 0.004, 0.2)
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  }

  function step(dt) {
    if (drive) {
      stepDrive(dt)
      wake()
    } else if (tween) {
      tween.t += dt
      const k = Math.min(1, tween.t / (tween.length || 1.1))
      place(between(tween.a, tween.b, easeInOut(k)))
      if (k >= 1) {
        tween = null
        if (tour?.stop === 0) stopTour() // back on the whole car: the tour is over
        if (!tour) controls.autoRotate = turning
      }
      wake()
    } else if (tour) {
      // rest on the view, drifting in a little, then move on to the next one
      tour.wait -= dt
      const p = here()
      p.orbit.radius *= 1 - 0.03 * dt
      place(p)
      if (tour.wait <= 0) {
        tour.stop = (tour.stop + 1) % VIEWS.length
        tour.wait = TOUR_HOLD
        setView(tour.stop)
        tween = { a: here(), b: aim(VIEWS[tour.stop]), t: 0, length: TOUR_MOVE }
      }
      wake()
    } else if (phase === 'ready') {
      controls.update()
      if (controls.autoRotate) wake()
    }
    if (camera.position.y < -0.26) {
      camera.position.y = -0.26
      camera.lookAt(controls.target)
    }
    if (phase === 'ready') {
      const close = camera.position.distanceTo(controls.target) < aim(VIEWS[0]).orbit.radius * 0.66
      if (close !== zoomed) onZoomed((zoomed = close))
    }
  }

  function setRatio(r) {
    if (r === ratio) return
    ratio = r
    renderer.setPixelRatio(r)
  }

  // If this device cannot keep up while things move, draw fewer pixels instead of stuttering
  const pace = { time: 0, frames: 0 }
  function watchPace(dt) {
    pace.time += dt
    if (++pace.frames < 40) return
    const each = pace.time / pace.frames
    pace.time = pace.frames = 0
    if (each > 0.034 && moveRatio > coarsest) moveRatio = Math.max(coarsest, moveRatio * 0.8)
    else if (each < 0.019 && moveRatio < sharpest) moveRatio = Math.min(sharpest, moveRatio / 0.8)
  }

  let last = 0
  let raf = 0
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.06, (now - last) / 1000 || 0)
    last = now
    if (!onScreen) return
    step(dt)
    const moving = phase !== 'loading' && !!(drive || tween || tour || controls.autoRotate || held)
    if (!moving) {
      pace.time = pace.frames = 0
      // at rest: back to every pixel the screen has
      if (ratio !== sharpest) {
        setRatio(sharpest)
        wake(1)
      }
    }
    if (need <= 0) return
    need--
    if (moving) setRatio(moveRatio)
    draw()
    if (moving) watchPace(dt)
  }

  /* ---- Zoom heads for the paper under the pointer and stops just in front of it ---- */
  const spot = new THREE.WebGLRenderTarget(1, 1)
  const depthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide })
  const pixel = new Uint8Array(4)
  const ahead = new THREE.Vector3()
  const middle = new THREE.Vector3(0, -0.02, 0)
  function depthAt(x, y) {
    const { near, far } = camera
    const hidden = [dome, ground, road, contact, scenery, ...glows].filter((o) => o.visible)
    hidden.forEach((o) => (o.visible = false))
    camera.setViewOffset(width, height, x, y, 1, 1)
    scene.overrideMaterial = depthMaterial
    renderer.setRenderTarget(spot)
    renderer.setClearColor(0xffffff, 1)
    renderer.clear()
    renderer.render(scene, camera)
    renderer.readRenderTargetPixels(spot, 0, 0, 1, 1, pixel)
    renderer.setRenderTarget(null)
    scene.overrideMaterial = null
    camera.clearViewOffset()
    hidden.forEach((o) => (o.visible = true))
    if (pixel[0] > 254 && pixel[1] > 254) return 0
    const f = 255 / 256
    const z = (pixel[0] * f + (pixel[1] * f) / 256 + (pixel[2] * f) / 65536 + pixel[3] / 16777216) / 255
    return (near * far) / (far - (far - near) * z)
  }
  function lockOn(clientX, clientY) {
    const box = canvas.getBoundingClientRect()
    let d = depthAt(clientX - box.left, clientY - box.top)
    controls.zoomToCursor = d > 0
    controls.minDistance = 0.14
    if (!d) d = depthAt(width / 2, height / 2)
    if (!d) controls.minDistance = Math.min(1.2, camera.position.distanceTo(controls.target))
    if (d > controls.minDistance) {
      controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(ahead), d)
    }
  }

  function takeOver() {
    stopTour()
    tween = null
    if (turning) setTurning(false)
    setView(-1)
  }

  const wheelSpot = { at: 0, x: 0, y: 0 }
  const onWheel = (e) => {
    if (phase !== 'ready') return
    const distance = camera.position.distanceTo(controls.target)
    // Already zoomed right out: let the page scroll
    controls.enableZoom = !(e.deltaY > 0 && distance > controls.maxDistance * 0.985)
    if (!controls.enableZoom) return
    takeOver()
    const now = performance.now()
    if (e.deltaY < 0 && (now - wheelSpot.at > 180 || Math.hypot(e.clientX - wheelSpot.x, e.clientY - wheelSpot.y) > 6)) {
      lockOn(e.clientX, e.clientY)
      wheelSpot.x = e.clientX
      wheelSpot.y = e.clientY
    }
    if (e.deltaY > 0) controls.target.lerp(middle, smoothstep(distance, 1, 5) * 0.3)
    wheelSpot.at = performance.now()
  }
  const fingers = new Map()
  const onDown = (e) => {
    if (phase === 'driving') skip()
    if (phase !== 'ready') return
    controls.enableZoom = true
    fingers.set(e.pointerId, e)
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()]
      lockOn((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2)
    }
  }
  const onUp = (e) => fingers.delete(e.pointerId)
  const onKey = (e) => {
    const turn = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key]
    const zoom = { '+': 0.85, '=': 0.85, '-': 1.18 }[e.key]
    if (phase !== 'ready' || (!turn && !zoom)) return
    e.preventDefault()
    takeOver()
    const p = here()
    if (turn) {
      p.orbit.theta += turn[0]
      p.orbit.phi = clamp(p.orbit.phi + turn[1], 0.1, controls.maxPolarAngle)
    } else {
      p.orbit.radius = clamp(p.orbit.radius * zoom, 0.4, controls.maxDistance)
    }
    place(p)
    wake()
  }

  controls.addEventListener('change', () => wake())
  controls.addEventListener('start', takeOver)
  controls.addEventListener('start', () => (held = true))
  controls.addEventListener('end', () => (held = false))
  canvas.addEventListener('wheel', onWheel, { capture: true, passive: true })
  canvas.addEventListener('pointerdown', onDown, true)
  canvas.addEventListener('keydown', onKey)
  window.addEventListener('pointerup', onUp, true)
  window.addEventListener('pointercancel', onUp, true)

  const sizer = new ResizeObserver(resize)
  sizer.observe(host)
  const seen = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting
    wake()
  })
  seen.observe(host)

  async function load() {
    const res = await fetch(MODEL_URL, { signal: abort.signal })
    if (!res.ok) throw new Error(`The car model answered with HTTP ${res.status}`)
    const total = Number(res.headers.get('content-length')) || MODEL_BYTES
    const reader = res.body.getReader()
    const parts = []
    let got = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      parts.push(value)
      got += value.length
      progress = Math.min(1, got / total)
      onProgress(progress)
      putCar(START_X)
      wake()
    }
    const gltf = await new GLTFLoader().parseAsync(await new Blob(parts).arrayBuffer(), '')
    if (dead) return
    const root = gltf.scene.getObjectByName('VintagePaperCar') || gltf.scene
    const sharp = renderer.capabilities.getMaxAnisotropy()
    const maps = new Set()
    root.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = o.receiveShadow = true
      o.material.shadowSide = THREE.DoubleSide
      for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) {
        const t = o.material[key]
        if (t) {
          t.anisotropy = sharp
          maps.add(t)
        }
      }
    })
    for (const part of [...root.children]) {
      if (part.name.startsWith('Wheel_')) {
        wheels.push(part)
        rig.add(part)
      } else {
        sprung.add(part)
      }
    }
    car = root
    // Hand everything to the graphics card now, so the drive itself runs smoothly
    maps.forEach((t) => renderer.initTexture(t))
    await renderer.compileAsync(scene, camera)
    if (dead) return
    if (calm) {
      place(aim(VIEWS[0]))
      arrive()
    } else {
      startDrive()
    }
  }

  setTheme('night')
  resize()
  putCar(START_X)
  raf = requestAnimationFrame(frame)
  load().catch((error) => {
    if (dead || error.name === 'AbortError') return
    console.error(error)
    setPhase('error')
  })

  return {
    go,
    skip,
    setTheme,
    setTurning,
    driveIn: startDrive,
    // moves the clock by hand, for checking single frames
    debug: { step, draw, stop: () => cancelAnimationFrame(raf), camera, controls, glows, rig },
    dispose() {
      dead = true
      abort.abort()
      cancelAnimationFrame(raf)
      sizer.disconnect()
      seen.disconnect()
      window.removeEventListener('pointerup', onUp, true)
      window.removeEventListener('pointercancel', onUp, true)
      controls.dispose()
      scene.traverse((o) => {
        o.geometry?.dispose()
        for (const m of [].concat(o.material || [])) {
          for (const v of Object.values(m)) if (v?.isTexture) v.dispose()
          m.dispose()
        }
      })
      spot.dispose()
      depthMaterial.dispose()
      envTarget.dispose()
      pmrem.dispose()
      room.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
