import {
  group,
  egg,
  box,
  cyl,
  line,
  ring,
  plant,
  chair,
  desk,
  tools,
  mirror,
  mannequinBust,
  pmuDeviceStand,
  gold,
  cream,
  walnut,
  ink,
  pi,
} from './studio.mjs'

function pendant(p, x, z, h) {
  cyl(p, walnut, x, h + 1, z, 0.006, 2)
  cyl(p, gold, x, h, z, 0.045, 0.115, 0.133)
  egg(p, '#fff9d5', x, h - 0.055, z, 0.058)
}

function palm(p, x, z, s) {
  const g = group(p, '', x, 0, z)
  g.scale.setScalar(s)
  cyl(g, '#745341', 0, 1.4, 0, 0.048, 2.8, 0.094)
  for (let i = 0; i < 11; i++) {
    const b = group(g, '', 0, 2.8, 0)
    b.rotation.y = i * 2.4
    b.rotation.z = i * 0.123 - 0.48
    for (let j = 0; j < 10; j++) {
      const t = j / 10
      const m = box(b, i % 2 ? '#4a6a48' : '#63824f', t, 0.17 * Math.sin(t * 4), 0, 0.135, 0.02, 0.045 + 0.27 * Math.sin(t * 3))
      m.rotation.z = 0.64 * Math.cos(t * 4)
      m.rotation.y = 0.25
    }
  }
}

function room(p) {
  box(p, '#dcc7ac', 0, -0.08, 0, 16, 0.16, 15)
  box(p, '#e8d9c3', 0, 3, -3, 16, 6, 0.12)
  for (let i = -18; i <= 18; i++) {
    box(p, '#92745b', i * 0.52, 0.001, 0, 0.002, 0.002, 12)
    box(p, '#92745b', 0, 0.001, i * 0.52, 12, 0.002, 0.002)
  }
}

function autoRickshaw(p, x, z, rotY = 0) {
  const g = group(p, 'AutoRickshaw', x, 0, z)
  g.rotation.y = rotY
  // Three rubber tires touching y = 0
  for (const [wx, wz] of [[-0.68, -0.44], [-0.68, 0.44], [0.76, 0]]) {
    cyl(g, '#1c1d22', wx, 0.21, wz, 0.21, 0.11).rotation.x = pi / 2
    cyl(g, '#cfd6df', wx, 0.21, wz, 0.09, 0.12).rotation.x = pi / 2
  }
  // Yellow chassis + passenger deck
  box(g, '#f3b724', -0.14, 0.42, 0, 1.38, 0.36, 0.94)
  box(g, '#f3b724', 0.66, 0.52, 0, 0.46, 0.56, 0.72)
  box(g, '#202630', 0.66, 0.24, 0, 0.32, 0.14, 0.24)
  // Dark canopy roof + upright pillars + windshield
  box(g, '#18212b', -0.05, 1.36, 0, 1.38, 0.09, 0.92)
  box(g, '#18212b', -0.68, 0.98, 0, 0.14, 0.76, 0.9)
  for (const kz of [-0.4, 0.4]) {
    cyl(g, '#202833', 0.5, 1.06, kz, 0.022, 0.62)
    cyl(g, '#202833', -0.08, 0.98, kz, 0.018, 0.78)
    egg(g, '#fff5cc', 0.9, 0.56, kz * 0.62, 0.06, 0.06, 0.04)
  }
  box(g, '#97cada', 0.56, 1.05, 0, 0.03, 0.44, 0.76)
  box(g, '#77432d', -0.45, 0.66, 0, 0.32, 0.16, 0.82)
}

function flowerStall(p, x, z) {
  const g = group(p, 'FlowerStall', x, 0, z)
  box(g, walnut, 0, 0.38, 0, 1.24, 0.76, 0.56)
  box(g, '#9d5939', 0, 0.78, 0, 1.32, 0.06, 0.64)
  for (const k of [-1, 1]) {
    cyl(g, walnut, k * 0.54, 1.02, 0.2, 0.024, 2.04)
    cyl(g, walnut, k * 0.54, 1.02, -0.2, 0.024, 2.04)
  }
  box(g, '#e88938', 0, 2.04, 0, 1.44, 0.09, 0.86)
  // Overflowing marigold and jasmine baskets + hanging garlands
  for (let i = 0; i < 48; i++) {
    egg(
      g,
      ['#f4a11f', '#ffcb28', '#c04451', '#f7e8c9'][i % 4],
      0.095 * (i % 12) - 0.52,
      0.84 + 0.042 * Math.sin(i * 7),
      -0.15 + 0.095 * Math.floor(i / 12),
      0.072
    )
  }
  for (let i = -5; i <= 5; i++) {
    const c = i % 2 ? '#f7f0df' : i % 4 === 0 ? '#f49c1a' : '#ffcb2e'
    for (let j = 0; j < 9; j++) {
      egg(g, c, i * 0.105, 1.95 - j * 0.048, 0.35, 0.022, 0.025, 0.022)
    }
  }
}

export function home(p) {
  const wood = '#89482b', wall = '#e4af78'
  for (let i = -20; i <= 20; i++) box(p, i % 2 ? wood : walnut, i * 0.234, -0.04, 0, 0.233, 0.08, 9)
  // Open casements, mouldings and soft draped curtains
  for (const [x, y, w, h] of [[-4, 2, 5, 5], [3.52, 2, 5, 5], [0, 0.295, 5, 0.59], [0, 3.46, 5, 2]]) {
    box(p, wall, x, y, -1.44, w, h, 0.125)
  }
  for (let i = -2; i <= 2; i++) {
    box(p, wood, -0.24 + i * 0.63, 1.53, -1.39, i % 2 ? 0.032 : 0.063, 1.91, 0.085)
  }
  for (const y of [0.59, 1.16, 1.94, 2.45]) box(p, wood, -0.24, y, -1.39, 2.58, 0.046, 0.064)
  box(p, wood, -0.24, 0.56, -1.33, 2.86, 0.095, 0.28)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const x = -0.24 + side * (1.08 + 0.044 * i)
      const c = i % 2 ? '#ffe4bd' : '#f9d4a2'
      line(p, c, 0.052, [x, 0.31, -1.12], [x + side * 0.13, 0.96, -1.12], [x - side * 0.08, 2.16, -1.12], [x - side * 0.28, 2.79, -1.12])
    }
  }
  for (let i = -10; i <= 10; i++) {
    const h = 1.05 + Math.sin(i * 19) * 0.47
    box(p, i % 2 ? '#e3b27a' : '#efc89e', i * 0.9, h / 2, -5, 0.88, h, 1.6)
    box(p, cream, i * 0.9, h, -5, 0.98, 0.06, 1.72)
    for (let j = -1; j <= 1; j++) box(p, '#766553', i * 0.9 + j * 0.25, h - 0.24, -4.18, 0.14, 0.24, 0.02)
  }
  palm(p, -1.32, -3.56, 0.85)
  palm(p, 0.82, -3, 0.73)
  palm(p, -2.71, -4, 0.96)

  // Wall shelf, framed botanical artwork, and study books
  for (let j = 0; j < 3; j++) {
    box(p, wood, 1.94, 0.85 + j * 0.013, -1.31, 0.89, 0.032, 0.23)
    box(p, [ink, cream, wood][j], 1.85, 0.96 + j * 0.044, -1.29, 0.36, 0.043, 0.19)
  }
  box(p, gold, 1.87, 1.75, -1.36, 0.69, 0.84, 0.05)
  box(p, cream, 1.87, 1.75, -1.32, 0.64, 0.79, 0.04)
  for (let i = 0; i < 6; i++) egg(p, '#527052', 1.87 + 0.079 * (-1) ** i, 1.53 + i * 0.08, -1.29, 0.045, 0.116, 0.005).rotation.z = (-1) ** (i + 1) * 0.84

  chair(p, 0, 0)
  desk(p, -0.61, 0)
  mirror(p, -0.81, -0.38)
  tools(p, -0.82, 0.13)
  plant(p, -0.83, 0.73, 0.71, 0.215)
  plant(p, 0.99, 0, -0.66, 1.38)
  plant(p, -1.96, 0, 1.14, 1.32)
  pendant(p, -1.03, -0.68, 1.84)
  for (let i = 0; i < 4; i++) box(p, [ink, cream, walnut, '#a45638'][i], -0.49, 0.76 + i * 0.053, -0.627, 0.263, 0.05, 0.36)
  cyl(p, '#c46b45', -0.405, 0.783, 0.45, 0.059, 0.107, 0.046)
  cyl(p, walnut, -0.405, 0.838, 0.45, 0.05, 0.003)
  ring(p, '#c46b45', -0.35, 0.796, 0.45, 0.033, 0.007)
}

export function chennai(p) {
  // Sun-warmed wet-look avenue + dual tiled Chennai pavements
  box(p, '#4f5561', 0, -0.1, 0, 44, 0.2, 18)
  for (const z of [0.1, -5]) {
    for (let i = -14; i <= 14; i++) box(p, '#d4b89c', i, -0.064, z, 0.995, 0.128, 2.38)
  }
  // Heritage South Indian street facades with shuttered windows, awnings, palms & street lamps
  for (let i = -5; i <= 5; i++) {
    const x = i * 2.5, h = 4.1 + 0.65 * Math.sin(i * 8)
    box(p, ['#edaa76', '#a5c9bf', '#ffd595', '#e79d87'][(i + 8) % 4], x, h / 2, -7.1, 2.49, h, 3)
    box(p, cream, x, h, -7.1, 2.59, 0.16, 3.24)
    for (const k of [-1, 1]) {
      box(p, '#33485a', x + k * 0.5, 2.72, -5.56, 0.62, 0.89, 0.08)
      box(p, cream, x + k * 0.5, 3.2, -5.54, 0.72, 0.1, 0.12)
      box(p, '#56433c', x + k * 0.5, 0.9, -5.56, 0.91, 1.8, 0.09)
    }
    for (let j = -6; j <= 6; j++) box(p, j % 2 ? cream : i % 2 ? '#2b6466' : '#ba4931', x + j * 0.183, 1.96, -5.3, 0.183, 0.071, 0.72).rotation.x = 0.3
    if (i % 2) palm(p, x, -4.65, 1.42)
    else {
      cyl(p, ink, x, 1.25, -4.45, 0.036, 2.5)
      egg(p, '#fff3cd', x, 2.54, -4.45, 0.14)
    }
  }

  // Stylized yellow-and-black Chennai auto-rickshaw (replaces flat red slab)
  autoRickshaw(p, -1.15, -2.95, 0.04)
  autoRickshaw(p, -5.4, -3.15, -0.02)

  // Vibrant Chennai marigold & jasmine flower stalls in visible mid/right foreground
  flowerStall(p, -2.9, -1.05)
  flowerStall(p, 1.68, -0.95)

  // MAP Academy directional avenue signpost on visible right side
  cyl(p, ink, 2.55, 0.92, -0.95, 0.036, 1.84)
  cyl(p, gold, 2.55, 0.05, -0.95, 0.09, 0.1)
  box(p, ink, 2.55, 1.84, -0.95, 1.06, 0.54, 0.065)
  box(p, gold, 2.55, 1.84, -0.95, 1.08, 0.56, 0.045)
  group(p, 'Direction', 2.55, 1.84, -0.912)
  plant(p, -3.6, 0, 1.29, 0.98)
}

function panels(p, z, signY = 2.04) {
  for (let i = -18; i <= 18; i++) {
    box(p, i % 2 ? '#a56539' : '#bd844a', i * 0.18, 1.6, z, 0.166, 3.2, 0.16)
  }
  box(p, ink, 0, 1.6, z + 0.1, 3.8, 3.2, 0.08)
  for (const x of [-1.86, 1.86]) box(p, gold, x, 1.6, z + 0.15, 0.026, 3.2, 0.031)
  group(p, 'Sign', 0, signY, z + 0.155)
}

export function reception(p) {
  room(p)
  panels(p, -2.84, 2.06)
  box(p, cream, 0, 0.55, -1.75, 2.74, 1.1, 0.58)
  box(p, ink, 0, 0.57, -1.44, 2.38, 0.91, 0.08)
  box(p, gold, 0, 0.08, -1.44, 2.42, 0.045, 0.1)
  box(p, gold, 0, 1.12, -1.75, 2.86, 0.046, 0.64)
  for (const k of [-1, 1]) {
    box(p, '#b8ad9d', k * 3, 1.62, 1, 3.96, 3.24, 0.23)
    box(p, ink, k * 1.06, 1.2, 1, 0.14, 2.4, 0.27)
    plant(p, k * 1.65, 0, 1.35, 1.19)
    plant(p, k * 1.71, 0, -1.27, 1.35)
    pendant(p, k * 0.89, -1.78, 2.18)
    const door = group(p, k > 0 ? 'DoorR' : 'DoorL', k * 0.5, 0, 1)
    box(door, '#97cada', 0, 1.22, 0, 0.97, 2.44, 0.02)
    for (const j of [-1, 1]) box(door, ink, j * 0.485, 1.22, 0, 0.041, 2.44, 0.06)
    box(door, gold, -k * 0.355, 1.14, 0.06, 0.031, 0.47, 0.04)
    box(p, ink, 2.26, 0.281, 0, 0.75, 0.55, 1.52)
  }
  box(p, ink, 0, 2.94, 1, 8, 1.05, 0.32)
  box(p, gold, 0, 2.44, 1.06, 8, 0.04, 0.36)
  group(p, 'Entrance', 0, 2.94, 1.182)
}

export function classroom(p) {
  room(p)
  // Studio presentation screen frame (mapped cleanly with classroom-screen.webp)
  box(p, gold, -0.15, 1.88, -2.9, 2.78, 1.56, 0.08)
  box(p, ink, -0.15, 1.88, -2.86, 2.7, 1.48, 0.08)
  group(p, 'Screen', -0.15, 1.88, -2.815)

  for (let i = -5; i <= 5; i++) {
    box(p, cream, i * 0.65, 0.52, -2.47, 0.642, 1.04, 0.64)
    box(p, gold, i * 0.65, 0.91, -2.13, 0.17, 0.014, 0.024)
  }
  for (const x of [-1.66, 1.47]) {
    plant(p, x, 1.048, -2.43, 0.69)
    pendant(p, x, -1.8, 2.37)
  }

  desk(p, -0.61, 0, cream)
  chair(p, 0, 0)
  tools(p, -0.74, 0.26)
  mirror(p, -0.8, -0.22)
  pmuDeviceStand(p, -0.66, 0.73, 0.48)
  // Flat ivory practice pad anchor + sculpted mannequin bust set further back on desk
  group(p, 'PracticePad', -0.45, 0.734, 0.02)
  mannequinBust(p, -0.65, 0.73, -0.47, 1.32)

  // Secondary training station behind for architectural depth
  desk(p, -0.61, 2.48, cream)
  tools(p, -0.62, 1.98)
  mannequinBust(p, -0.64, 0.73, 2.35, 1.2)
}

export function graduation(p) {
  room(p)
  // Position crest cleanly centered between mentor and graduate inside the stage arch
  panels(p, -1.87, 1.84)
  const sign = p.getObjectByName('Sign')
  if (sign) sign.position.x = -0.36
  cyl(p, ink, 0, -0.035, 0, 1.72, 0.072)
  ring(p, gold, 0, 0.002, 0, 1.7, 0.012).rotation.x = pi / 2
  // Sleek academy presentation podium on stage left
  box(p, ink, -1.25, 0.56, 0.35, 0.56, 1.12, 0.48)
  box(p, gold, -1.25, 1.13, 0.35, 0.62, 0.035, 0.54)
  for (const k of [-1, 1]) {
    plant(p, k * 1.56, 0, -1.05, 1.51)
    for (let j = 0; j < 3; j++) pendant(p, k * (1.26 + j * 0.26), -1.3, 2.19 + j * 0.2)
    if (k === 1) for (const r of [1.14, 1.18]) ring(p, gold, 0, 1.44, -1.69, r, 0.008)
  }
}
