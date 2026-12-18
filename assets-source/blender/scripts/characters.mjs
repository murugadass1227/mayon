import * as T from 'three'
import { group, egg, mesh, cyl, profile, line, ring, gold, cream, teal, ink, pi } from './studio.mjs'

export function character(mentor = false) {
  const root = new T.Group()
  const skin = mentor ? '#9c5a3c' : '#b66a45', hair = '#23151b', silk = mentor ? cream : teal
  const pelvis = group(root, 'Pelvis', 0, 0.92, 0)
  const spine = group(pelvis, 'Spine')
  const head = group(spine, 'Head', 0, 0.555, 0)
  const face = group(head, 'Face', 0, 0.089, 0)

  // Sculpted natural facial features: chin, nose bridge, brow & cheek planes.
  const surface = new T.SphereGeometry(1, 80, 60)
  const points = surface.attributes.position
  const bell = (v, center, width) => Math.exp(-Math.pow((v - center) / width, 2))
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i) * 0.094, y = points.getY(i) * 0.124, z = points.getZ(i)
    const jaw = bell(y, -0.111, 0.049)
    const relief = 0.018 * bell(x, 0, 0.012) * bell(y, -0.028, 0.029) + 0.014 * bell(x, 0, 0.014) * bell(y, -0.05, 0.009)
      + 0.006 * bell(Math.abs(x), 0.049, 0.025) * bell(y, -0.036, 0.021)
      - 0.004 * bell(Math.abs(x), 0.039, 0.019) * bell(y, -0.014, 0.01)
    points.setXYZ(i, x * (1 - 0.125 * jaw), y, z * 0.103 + 0.034 * jaw + (z > 0 ? relief : 0))
  }
  surface.computeVertexNormals()
  mesh(face, skin, surface, 0, 0, 0)
  egg(face, '#912835', 0, 0.013, 0.102, 0.0038)

  for (const k of [-1, 1]) {
    const eye = group(face, '', k * 0.039, -0.016, 0.091)
    eye.rotation.y = k * 0.42
    egg(eye, '#fff3de', 0, 0, 0, 0.021, 0.007, 0.004)
    egg(eye, hair, 0, 0, 0.004, 0.007, 0.007, 0.003)
    egg(eye, cream, 0.002, 0.002, 0.007, 0.0015)
    line(eye, hair, 0.0024, [-0.022, 0, 0], [0, 0.007, 0.004], [0.023, 0.002, 0])
    line(eye, hair, 0.0034, [-0.024, 0.018, -0.001], [0, 0.023, 0.002], [0.024, 0.017, 0])
    egg(face, skin, k * 0.092, -0.028, 0, 0.016, 0.026, 0.016)
    ring(face, gold, k * 0.103, -0.065, 0, 0.017, 0.003).rotation.y = k * 1.1
    egg(face, gold, k * 0.103, -0.085, 0, 0.007, 0.011, 0.007)
    egg(face, hair, k * 0.057, 0.073, -0.009, 0.051, 0.064, 0.095).rotation.z = k * 0.66
    for (let i = 0; i < 11; i++) {
      line(
        face,
        i % 2 ? '#362428' : hair,
        0.0038,
        [k * 0.004, 0.084 + i * 0.004, 0.076 - i * 0.004],
        [k * 0.071, 0.062 + i * 0.004, 0.063 - i * 0.003],
        [k * 0.096, 0.001 + i * 0.006, 0.001],
        [k * 0.074, -0.01 + i * 0.004, -0.087],
        [k * 0.036, -0.035, -0.148]
      )
    }
    line(face, hair, 0.0018, [k * 0.05, 0.071, 0.065], [k * 0.081, 0.01, 0.056], [k * 0.082, -0.026, 0.05], [k * 0.075, -0.057, 0.056])
    cyl(face, gold, k * 0.103, -0.087, 0, 0.004, 0.012, 0.014)
    for (let j = -2; j <= 2; j++) egg(face, cream, k * 0.103, -0.095, j * 0.005, 0.0025)
  }

  const smile = group(face, 'Smile', 0, -0.076, 0.102)
  line(smile, '#852f32', 0.004, [-0.023, 0.004, -0.005], [0, 0, 0.003], [0.023, 0.004, -0.005])
  egg(smile, '#b04843', 0, -0.003, 0.001, 0.018, 0.005, 0.004)
  egg(face, hair, 0, 0.032, -0.041, 0.105, 0.124, 0.104)
  egg(face, hair, 0, -0.025, -0.151, 0.072, 0.069, 0.067)
  if (!mentor) {
    for (let i = 0; i < 17; i++) {
      const a = i * pi / 12
      egg(face, cream, Math.cos(a) * 0.078, Math.sin(a) * 0.071 - 0.023, -0.128, 0.012)
      egg(face, '#ffcc69', Math.cos(a) * 0.076, Math.sin(a) * 0.069 - 0.023, -0.139, 0.005)
    }
  }

  cyl(spine, skin, 0, 0.522, 0, 0.043, 0.16, 0.054)
  profile(
    spine,
    silk,
    [[0, -0.11], [0.19, -0.113], [0.16, 0.055], [0.12, 0.176], [0.152, 0.322], [0.176, 0.398], [0.154, 0.448], [0.068, 0.483], [0, 0.48]],
    0.76
  )
  for (let i = 0; i < 2; i++) {
    line(spine, gold, 0.003, [-0.07, 0.474, 0.021], [-0.054, 0.446, 0.077], [0, 0.402 - i * 0.024, 0.13], [0.054, 0.446, 0.077], [0.07, 0.474, 0.021])
  }
  for (let i = 0; i < 5; i++) egg(spine, gold, 0, 0.338 - i * 0.042, 0.118 - i * 0.006, 0.005)
  for (let k = -2; k <= 2; k++) {
    for (let r = 0; r < 3; r++) {
      const x = k * 0.038, y = 0.254 - r * 0.061, z = Math.sqrt(0.13 ** 2 - x * x) * 0.76
      for (let i = 0; i < 4; i++) egg(spine, gold, x + 0.004 * Math.sin(i * pi / 2), y + 0.005 * Math.cos(i * pi / 2), z, 0.0025)
    }
  }

  for (const k of [-1, 1]) {
    const side = k === 1 ? 'L' : 'R'
    // Refined shoulder joint tucked cleanly into torso line without protruding ball joints
    const arm = group(spine, 'Arm' + side, k * 0.158, 0.402, 0)
    egg(arm, silk, 0, 0, 0, 0.048, 0.048, 0.05)
    cyl(arm, silk, 0, -0.14, 0, 0.048, 0.28, 0.042)
    egg(arm, silk, 0, -0.28, 0, 0.042)
    const elbow = group(arm, 'Elbow' + side, 0, -0.28, 0)
    cyl(elbow, skin, 0, -0.125, 0, 0.038, 0.25, 0.026)
    cyl(elbow, silk, 0, -0.052, 0, 0.043, 0.106, 0.042)
    for (const h of [0.09, 0.105, 0.218, 0.231]) cyl(elbow, gold, 0, -h, 0, h > 0.2 ? 0.031 : 0.044, 0.007)
    egg(elbow, skin, 0, -0.278, 0, 0.023, 0.052, 0.035)
    for (let i = 0; i < 4; i++) egg(elbow, skin, 0, -0.324, 0.022 - i * 0.015, 0.01, 0.03 - i * 0.002, 0.0085)
    egg(elbow, skin, -k * 0.019, -0.288, 0.025, 0.012, 0.032, 0.013).rotation.x = -0.61

    const thigh = group(pelvis, 'Thigh' + side, k * 0.082, 0, 0)
    egg(thigh, ink, 0, -0.072, 0, 0.072, 0.12, 0.085)
    cyl(thigh, ink, 0, -0.211, 0, 0.07, 0.42, 0.056)
    const knee = group(thigh, 'Knee' + side, 0, -0.42, 0)
    egg(knee, ink, 0, 0, 0, 0.057)
    cyl(knee, ink, 0, -0.213, 0, 0.059, 0.426, 0.039)
    egg(knee, walnutShoe, 0, -0.454, 0.054, 0.05, 0.046, 0.111)
    egg(knee, '#241619', 0, -0.483, 0.054, 0.052, 0.016, 0.114)
  }
  return root
}
const walnutShoe = '#713d32'

export function actions() {
  function clip(name, frames) {
    const tracks = []
    const times = frames.map((_, i) => i / (frames.length - 1))
    for (const key of Object.keys(frames[0])) {
      if (key === 'height') {
        tracks.push(new T.VectorKeyframeTrack('Pelvis.position', times, frames.flatMap(f => [0, f.height, 0])))
      } else {
        tracks.push(
          new T.QuaternionKeyframeTrack(
            key + '.quaternion',
            times,
            frames.flatMap(f => {
              const v = f[key]
              return new T.Quaternion().setFromEuler(new T.Euler(...(Array.isArray(v) ? v : [v, 0, 0]))).toArray()
            })
          )
        )
      }
    }
    return new T.AnimationClip(name, 1, tracks)
  }

  // Grounded seated pose: left hand rests smoothly on sketchbook edge, right hand writes on paper
  const sit = {
    height: 0.55,
    ThighL: -1.5,
    ThighR: -1.5,
    KneeL: 1.47,
    KneeR: 1.47,
    Spine: 0.11,
    Head: 0.3,
    ArmL: [-0.39, 0.08, -0.06],
    ArmR: [-0.42, -0.1, 0.06],
    ElbowL: -1.5,
    ElbowR: -1.48,
  }
  const stand = {
    height: 0.92,
    ThighL: 0,
    ThighR: 0,
    KneeL: 0,
    KneeR: 0,
    Spine: 0,
    Head: 0,
    ArmL: 0,
    ArmR: 0,
    ElbowL: -0.15,
    ElbowR: -0.15,
  }
  const walk = Array.from({ length: 33 }, (_, i) => {
    const a = (i * pi) / 16, s = Math.sin(a), c = Math.cos(a)
    const l = 0.58 * Math.max(0, c), r = 0.58 * Math.max(0, -c)
    return {
      ...stand,
      height: 0.92 - 0.085 * s * s,
      ThighL: -0.44 * s - l / 2,
      ThighR: 0.44 * s - r / 2,
      KneeL: l,
      KneeR: r,
      ArmR: -0.32 * s,
      Spine: [0.02, 0.065 * s, 0.014 * c],
      Head: [-0.03, -0.06 * s, 0],
      ArmL: [0.12, 0, -0.04],
      ElbowL: -2.45,
    }
  })
  const holdNotebook = {
    ...stand,
    Spine: 0.02,
    Head: [-0.04, 0.04, 0],
    ArmL: [-0.32, 0.12, -0.08],
    ArmR: [0.08, 0, 0.04],
    ElbowL: -2.15,
    ElbowR: -0.22,
  }
  const holdFolio = {
    ...stand,
    ArmL: [-0.26, 0.08, 0.04],
    ArmR: [-0.26, -0.08, -0.04],
    ElbowL: -1.62,
    ElbowR: -1.62,
  }

  return [
    clip('idle', [stand, { ...stand, Head: [0.025, 0.075, 0] }, stand]),
    clip('breathing', [stand, { ...stand, height: 0.924, Spine: -0.025, Head: -0.015 }, stand]),
    clip('walk', walk),
    clip('look-around', [
      { ...stand, Head: [0.02, -0.22, 0.03], Spine: [0, -0.06, 0] },
      { ...stand, Head: [-0.08, 0.04, 0], Spine: [-0.02, 0.02, 0] },
      { ...stand, Head: [-0.05, 0.24, -0.03], Spine: [0, 0.06, 0] },
    ]),
    clip('sit', [sit, sit]),
    clip('study', [
      sit,
      { ...sit, Head: [0.14, 0.26, -0.04], Spine: 0.06, ArmR: [-0.38, -0.06, 0.05], ElbowR: -1.42 },
      { ...sit, Head: [0.24, 0.08, 0], Spine: 0.11 },
    ]),
    clip('write-notes', [
      sit,
      { ...sit, ArmR: [-0.46, -0.14, 0.08], ElbowR: -1.45, Head: [0.33, -0.04, 0] },
      { ...sit, ArmR: [-0.42, -0.06, 0.05], ElbowR: -1.5, Head: [0.3, 0.03, 0] },
    ]),
    clip('hold-notebook', [holdNotebook, { ...holdNotebook, Head: [-0.02, -0.04, 0] }, holdNotebook]),
    clip('stand-up', [
      sit,
      { ...sit, Spine: 0.3, ArmL: [-0.28, 0, -0.06], ElbowL: -1.62, ArmR: [-0.22, 0, 0.08], ElbowR: -1.1 },
      { ...stand, height: 0.74, Spine: 0.25, ThighL: -0.92, ThighR: -0.92, KneeL: 0.96, KneeR: 0.96, ArmL: [-0.36, 0, -0.05], ElbowL: -1.48 },
      { ...stand, ArmL: [0.12, 0, -0.04], ElbowL: -2.45 },
    ]),
    clip('receive-certificate', [{ ...stand, Head: 0.14, ArmL: [-0.2, 0, 0], ArmR: [-0.2, 0, 0], ElbowL: -1.1, ElbowR: -1.1 }, holdFolio, { ...holdFolio, Head: -0.05 }]),
    clip('celebrate-subtle', [
      holdFolio,
      { ...holdFolio, Head: [-0.06, 0.05, 0.02], Spine: -0.02 },
      { ...holdFolio, Head: [-0.04, -0.03, 0] },
    ]),
    clip('demonstrate', [
      { ...stand, ArmR: [-0.42, 0.08, 0.05], ElbowR: -0.78, Head: [0.22, 0.1, 0] },
      { ...stand, ArmR: [-0.62, 0.28, 0], ElbowR: -0.58, Head: [0.28, 0.18, 0] },
      { ...stand, ArmR: [-0.42, 0.08, 0.05], ElbowR: -0.78, Head: [0.22, 0.1, 0] },
    ]),
  ]
}
