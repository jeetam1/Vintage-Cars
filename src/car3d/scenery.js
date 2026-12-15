import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// The world round the car: a painted sky, paper hills on the horizon, origami trees and lanterns along the road.
// Sky and hills write their colours as they are, the same way three writes the fog, so they melt into the haze.

const { lerp, smoothstep } = THREE.MathUtils

export function rng(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export function paint(width, height, draw) {
  const c = document.createElement('canvas')
  c.width = width
  c.height = height
  draw(c.getContext('2d'))
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const srgb = (hex, target) => new THREE.Color(hex).getRGB(target, THREE.SRGBColorSpace)

// [azimuth, elevation] in degrees; azimuth 0 looks down the road, towards where the car comes from
function towards([azimuth, elevation], target = new THREE.Vector3()) {
  const a = THREE.MathUtils.degToRad(azimuth)
  const e = THREE.MathUtils.degToRad(elevation)
  return target.set(Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a))
}

const NOISE = /* glsl */ `
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
  }`

/* ---- Sky: gradient, the sun or moon with its glow, long streaks of cloud, stars at night ---- */
export function makeSky() {
  const uniforms = {
    zenith: { value: new THREE.Color() },
    mid: { value: new THREE.Color() },
    horizon: { value: new THREE.Color() },
    glow: { value: new THREE.Color() },
    orb: { value: new THREE.Color() },
    cloudLit: { value: new THREE.Color() },
    cloudShade: { value: new THREE.Color() },
    orbDir: { value: new THREE.Vector3(1, 0, 0) },
    orbSize: { value: 0.03 },
    clouds: { value: 0 },
    stars: { value: 0 },
  }
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(60, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          gl_Position.z = gl_Position.w; // on the far plane: drawn only where nothing else covers it
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 zenith, mid, horizon, glow, orb, cloudLit, cloudShade, orbDir;
        uniform float orbSize, clouds, stars;
        varying vec3 vDir;
        ${NOISE}
        float fbm(vec2 p) {
          float s = 0., a = .5;
          for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.07 + vec2(3.1, 1.7); a *= .5; }
          return s;
        }
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          float up = max(h, 0.);
          vec3 col = mix(horizon, mid, smoothstep(0., .2, up));
          col = mix(col, zenith, smoothstep(.1, .85, up));

          float c = dot(d, orbDir);
          float s = max(c, 0.);
          // kept off the very horizon, so a car far off in the haze never shows against it
          float above = smoothstep(0., .07, h);
          col = mix(col, glow, pow(s, 3.) * .38 * (1. - smoothstep(0., .5, up)) * above);
          col = mix(col, mix(glow, orb, .45), pow(s, 26.) * .6 * above);
          col += orb * pow(s, 900.) * .35 * above;

          if (clouds > 0. && h > 0.) {
            vec2 p = d.xz / (h + .1);
            float n = fbm(p * vec2(.8, 2.4) + vec2(4.2, 0.));
            float m = smoothstep(.66 - clouds * .2, .9 - clouds * .2, n) * smoothstep(.02, .1, h) * (1. - smoothstep(.3, .6, h));
            vec3 tint = mix(cloudShade, cloudLit, clamp(pow(s, 3.) * 1.2 + (n - .62) * 1.4, 0., 1.));
            col = mix(col, tint, m * .88);
          }

          if (stars > 0. && h > 0.) {
            vec2 g = vec2(atan(d.z, d.x), asin(h)) * 140.;
            vec2 cell = floor(g);
            float r = hash(cell);
            vec2 off = vec2(hash(cell + 7.1), hash(cell + 3.7)) - .5;
            float star = smoothstep(.22, 0., length(fract(g) - .5 - off * .55)) * step(.972, r) * (r - .972) * 36.;
            col += star * stars * smoothstep(.03, .25, h);
          }

          float disc = smoothstep(cos(orbSize * 1.1), cos(orbSize), c);
          col = mix(col, orb, disc * smoothstep(-.01, .01, h));
          col += (hash(gl_FragCoord.xy) - .5) / 255.;
          gl_FragColor = vec4(col, 1.);
        }`,
    }),
  )
  // drawn after everything solid, so the sky is only worked out for the pixels where it shows
  mesh.renderOrder = 10

  function set(theme) {
    for (const key of ['zenith', 'mid', 'horizon', 'glow', 'orb', 'cloudLit', 'cloudShade']) {
      srgb(theme[key], uniforms[key].value)
    }
    towards(theme.orbAt, uniforms.orbDir.value)
    uniforms.orbSize.value = theme.orbSize
    uniforms.clouds.value = theme.clouds
    uniforms.stars.value = theme.stars
  }

  return { mesh, set }
}

/* ---- Paper hills: rings of cut paper, each paler than the one in front, their feet lost in mist ---- */
function loop(n, rnd) {
  const v = Array.from({ length: n }, rnd)
  return (t) => {
    const x = t * n
    const i = Math.floor(x)
    const f = x - i
    const a = v[i % n]
    return a + (v[(i + 1) % n] - a) * f * f * (3 - 2 * f)
  }
}

function skyline(seed, sharp) {
  const rnd = rng(seed)
  const octaves = [5, 11, 23, 47, 97, 199].map((n, i) => ({ at: loop(n, rnd), amp: 0.55 ** i }))
  const total = octaves.reduce((s, o) => s + o.amp, 0)
  return (t) => {
    let p = 0
    for (const o of octaves) {
      const v = o.at(t)
      p += o.amp * lerp(v, 1 - Math.abs(2 * v - 1), sharp)
    }
    return smoothstep(p / total, 0.22, 0.82)
  }
}

const HILLS = [
  { radius: 60, height: 2.6, seed: 3, sharp: 0.1 },
  { radius: 72, height: 4.1, seed: 8, sharp: 0.45 },
  { radius: 86, height: 6.2, seed: 15, sharp: 0.8 },
  { radius: 102, height: 8.6, seed: 21, sharp: 1 },
]

export function makeHills(groundY) {
  const group = new THREE.Group()
  const shared = {
    horizon: { value: new THREE.Color() },
    rim: { value: new THREE.Color() },
    orbDir: { value: new THREE.Vector3(1, 0, 0) },
    rimPower: { value: 0 },
  }
  const layers = HILLS.map(({ radius, height, seed, sharp }) => {
    const top = skyline(seed, sharp)
    const n = 1024
    const position = new Float32Array((n + 1) * 6)
    const drop = new Float32Array((n + 1) * 2)
    const index = []
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const a = t * Math.PI * 2
      const fromRoad = Math.abs(Math.atan2(Math.sin(a), Math.cos(a)))
      // the hills part where the road runs off into the haze
      const valley = lerp(0.1, 1, smoothstep(fromRoad, 0.05, 0.5))
      const y = groundY + height * (0.14 + 0.86 * top(t)) * valley
      const x = Math.cos(a) * radius
      const z = Math.sin(a) * radius
      position.set([x, groundY - 1, z, x, y, z], i * 6)
      drop.set([y - groundY + 1, 0], i * 2)
      if (i < n) {
        const k = i * 2
        index.push(k, k + 2, k + 1, k + 1, k + 2, k + 3)
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3))
    geometry.setAttribute('drop', new THREE.BufferAttribute(drop, 1))
    geometry.setIndex(index)
    const material = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        ...shared,
        color: { value: new THREE.Color() },
        mistTop: { value: groundY + 0.9 + height * 0.2 },
        edge: { value: radius * 0.0045 },
      },
      vertexShader: /* glsl */ `
        attribute float drop;
        varying vec3 vPos;
        varying float vDrop;
        void main() {
          vPos = (modelMatrix * vec4(position, 1.)).xyz;
          vDrop = drop;
          gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 color, horizon, rim, orbDir;
        uniform float rimPower, mistTop, edge;
        varying vec3 vPos;
        varying float vDrop;
        ${NOISE}
        void main() {
          vec3 c = color * (.95 + .1 * noise(vec2(atan(vPos.z, vPos.x) * 220., vPos.y * 1.6)));
          float clear = smoothstep(${groundY.toFixed(3)}, mistTop, vPos.y);
          // the cut edge of the paper catches the light, most of all on the side facing the sun
          float facing = max(dot(normalize(vPos.xz), normalize(orbDir.xz)), 0.);
          c = mix(c, rim, (1. - smoothstep(0., edge, vDrop)) * (.25 + .75 * pow(facing, 4.)) * rimPower);
          c = mix(horizon, c, clear);
          gl_FragColor = vec4(c + (hash(gl_FragCoord.xy) - .5) / 255., 1.);
        }`,
    })
    const mesh = new THREE.Mesh(geometry, material)
    group.add(mesh)
    return material
  })

  function set(theme) {
    srgb(theme.horizon, shared.horizon.value)
    srgb(theme.rim, shared.rim.value)
    towards(theme.orbAt, shared.orbDir.value)
    shared.rimPower.value = theme.rimPower
    layers.forEach((m, i) => srgb(theme.hills[i], m.uniforms.color.value))
  }

  return { group, set }
}

/* ---- Origami trees in small groves, kept clear of the road and of the space the camera orbits in ---- */
const LEAVES = [0x8fa275, 0x7a9162, 0x6b8a70, 0x9cab7c, 0x5f7e68, 0xc59a58, 0xb8774f, 0xd1b071]

// clear: [x, z, radius] circles where no tree may stand
export function makeTrees(groundY, clear) {
  const crown = mergeGeometries([
    new THREE.ConeGeometry(0.56, 1.0, 6, 1).translate(0, 0.86, 0),
    new THREE.ConeGeometry(0.42, 0.86, 6, 1).translate(0, 1.38, 0),
  ])
  const trunk = new THREE.CylinderGeometry(0.045, 0.07, 0.5, 5).translate(0, 0.25, 0)
  const rnd = rng(29)
  const spots = []
  for (let grove = 0; grove < 30; grove++) {
    const side = rnd() < 0.5 ? -1 : 1
    const cx = -18 + rnd() * 70
    const cz = side * (5 + rnd() ** 1.2 * 28)
    const count = 2 + Math.floor(rnd() * 6)
    for (let i = 0; i < count; i++) {
      const x = cx + (rnd() - 0.5) * 6
      const z = cz + (rnd() - 0.5) * 4.5
      const size = 0.7 + rnd() * 0.9
      if (Math.abs(z) < 4.2 || clear.some(([cx2, cz2, r]) => Math.hypot(x - cx2, z - cz2) < r)) continue
      spots.push({ x, z, size, turn: rnd() * Math.PI * 2, lean: (rnd() - 0.5) * 0.06, leaf: rnd() })
    }
  }
  const leaves = new THREE.InstancedMesh(
    crown,
    new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.82 }),
    spots.length,
  )
  const trunks = new THREE.InstancedMesh(
    trunk,
    new THREE.MeshStandardMaterial({ color: 0x5c4436, roughness: 0.9 }),
    spots.length,
  )
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const c = new THREE.Color()
  spots.forEach((s, i) => {
    q.setFromEuler(new THREE.Euler(s.lean, s.turn, s.lean * 0.6))
    m.compose(new THREE.Vector3(s.x, groundY - 0.05, s.z), q, new THREE.Vector3(s.size, s.size * (0.9 + s.leaf * 0.3), s.size))
    leaves.setMatrixAt(i, m)
    trunks.setMatrixAt(i, m)
    // mostly greens, now and then an autumn tree
    leaves.setColorAt(i, c.setHex(LEAVES[Math.floor((s.leaf ** 1.6) * LEAVES.length)]))
  })
  const group = new THREE.Group()
  group.add(leaves, trunks)
  return group
}

/* ---- Paper lanterns on posts down both sides of the road ---- */
export function makeLanterns(groundY, glowMap) {
  const POST = 1.2
  const spots = []
  for (let x = 5; x <= 36; x += 3.9) for (const z of [-2.05, 2.05]) spots.push(new THREE.Vector3(x, groundY, z))

  const post = mergeGeometries([
    new THREE.CylinderGeometry(0.016, 0.024, POST, 6).translate(0, POST / 2, 0),
    new THREE.CylinderGeometry(0.03, 0.05, 0.035, 8).translate(0, POST + 0.15, 0),
    new THREE.CylinderGeometry(0.004, 0.004, 0.06, 4).translate(0, POST + 0.12, 0),
  ])
  const shade = new THREE.SphereGeometry(0.075, 14, 10).scale(1, 1.3, 1).translate(0, POST + 0.04, 0)
  const pool = new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2)

  const posts = new THREE.InstancedMesh(post, new THREE.MeshStandardMaterial({ color: 0x3a2c26, roughness: 0.6 }), spots.length)
  const shadeMaterial = new THREE.MeshStandardMaterial({ color: 0xf5e6cb, emissive: 0xffa04d, roughness: 0.7 })
  const shades = new THREE.InstancedMesh(shade, shadeMaterial, spots.length)
  const poolMaterial = new THREE.MeshBasicMaterial({
    color: 0xffc98a,
    map: paint(128, 128, (g) => {
      const f = g.createRadialGradient(64, 64, 0, 64, 64, 64)
      f.addColorStop(0, 'rgba(255,255,255,.85)')
      f.addColorStop(0.45, 'rgba(255,255,255,.3)')
      f.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = f
      g.fillRect(0, 0, 128, 128)
    }),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
  })
  const pools = new THREE.InstancedMesh(pool, poolMaterial, spots.length)
  const m = new THREE.Matrix4()
  spots.forEach((p, i) => {
    m.makeTranslation(p.x, p.y, p.z)
    posts.setMatrixAt(i, m)
    shades.setMatrixAt(i, m)
    m.makeTranslation(p.x, p.y + 0.006, p.z * 0.88)
    pools.setMatrixAt(i, m)
  })

  const glows = spots.map((p) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowMap,
        color: 0xffc27e,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    )
    s.position.set(p.x, p.y + POST + 0.04, p.z)
    s.scale.setScalar(0.62)
    return s
  })

  const group = new THREE.Group()
  group.add(posts, shades, pools, ...glows)
  let level = 0

  function set(theme) {
    level = theme.lanterns
    shadeMaterial.emissiveIntensity = level * 2.4
    poolMaterial.opacity = level * 0.55
    pools.visible = level > 0
  }

  // far off the glows thin out into the haze, so the car's own lamps stay the brightest thing on the road
  function update(camera, fog) {
    for (const s of glows) {
      const d = camera.position.distanceTo(s.position)
      s.material.opacity = level * (1 - 0.85 * smoothstep(d, fog.near, fog.far + 6))
      s.visible = level > 0
    }
  }

  return { group, set, update }
}

/* ---- Paper grain for the ground: soft mottling and stray fibres, tiling without seams ---- */
export function paperGrain() {
  const size = 512
  const t = paint(size, size, (g) => {
    const rnd = rng(5)
    g.fillStyle = '#fff'
    g.fillRect(0, 0, size, size)
    const tiled = (draw) => {
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) draw(dx, dy)
    }
    for (let i = 0; i < 700; i++) {
      const x = rnd() * size
      const y = rnd() * size
      const r = 6 + rnd() * 38
      g.fillStyle = rnd() < 0.5 ? `rgba(70,48,36,${0.02 + rnd() * 0.04})` : `rgba(255,255,255,${0.03 + rnd() * 0.05})`
      tiled((dx, dy) => {
        g.beginPath()
        g.arc(x + dx, y + dy, r, 0, Math.PI * 2)
        g.fill()
      })
    }
    g.lineWidth = 0.8
    for (let i = 0; i < 1600; i++) {
      const x = rnd() * size
      const y = rnd() * size
      const a = rnd() * Math.PI
      const l = 3 + rnd() * 12
      g.strokeStyle = rnd() < 0.55 ? `rgba(60,40,30,${0.08 + rnd() * 0.1})` : `rgba(255,255,255,${0.1 + rnd() * 0.15})`
      tiled((dx, dy) => {
        g.beginPath()
        g.moveTo(x + dx, y + dy)
        g.quadraticCurveTo(x + dx + Math.cos(a + 0.5) * l * 0.5, y + dy + Math.sin(a + 0.5) * l * 0.5, x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l)
        g.stroke()
      })
    }
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(34, 34)
  t.anisotropy = 8
  return t
}

export { towards }
