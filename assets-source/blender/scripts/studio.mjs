import * as T from 'three'
export const gold = '#dba652', cream = '#f9e8ca', walnut = '#77432d', ink = '#0e2d50', teal = '#146063'
export const pi = Math.PI
const materials = new Map()
const cube = new T.BoxGeometry(), orb = new T.SphereGeometry(1, 20, 14)

export function group(p, name, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.name = name
  g.position.set(x, y, z)
  p.add(g)
  return g
}

export function mesh(p, c, geo, x, y, z) {
  if (!materials.has(c)) {
    const metal = c === gold || c === '#b88c3e'
    materials.set(
      c,
      new T.MeshStandardMaterial({
        name: c === teal ? 'Silk' : c,
        color: c,
        roughness: metal ? 0.28 : 0.72,
        metalness: metal ? 0.58 : 0.02,
      })
    )
  }
  const m = new T.Mesh(geo, materials.get(c))
  m.position.set(x, y, z)
  p.add(m)
  return m
}

export function box(p, c, x, y, z, w, h, d) {
  const m = mesh(p, c, cube, x, y, z)
  m.scale.set(w, h, d)
  return m
}

export function egg(p, c, x, y, z, w, h = w, d = w) {
  const m = mesh(p, c, orb, x, y, z)
  m.scale.set(w, h, d)
  return m
}

export function cyl(p, c, x, y, z, r, h, b = r, n = 24) {
  return mesh(p, c, new T.CylinderGeometry(r, b, h, n), x, y, z)
}

export function line(p, c, r, ...points) {
  const path = new T.CatmullRomCurve3(points.map(v => new T.Vector3(...v)))
  return mesh(p, c, new T.TubeGeometry(path, points.length * 4, r, 6, false), 0, 0, 0)
}

export function ring(p, c, x, y, z, r, width) {
  return mesh(p, c, new T.TorusGeometry(r, width, 10, 44), x, y, z)
}

export function profile(p, c, points, zScale = 1) {
  const m = mesh(p, c, new T.LatheGeometry(points.map(v => new T.Vector2(...v)), 32), 0, 0, 0)
  m.scale.z = zScale
  return m
}

export function notebook(p, x, y, z) {
  const book = group(p, 'Notebook', x, y, z)
  box(book, '#79372a', 0, 0, 0, 0.27, 0.022, 0.205)
  box(book, cream, 0, 0.004, 0, 0.262, 0.018, 0.198)
  for (let i = -3; i <= 3; i++) box(book, '#cba580', 0, 0.014, i * 0.02, 0.195, 0.001, 0.001)
  return book
}

export function plant(p, x, y, z, s = 1) {
  const g = group(p, '', x, y, z)
  g.scale.setScalar(s)
  cyl(g, '#a04c34', 0, 0.16, 0, 0.18, 0.32, 0.12)
  cyl(g, '#ba6c46', 0, 0.31, 0, 0.19, 0.05)
  cyl(g, walnut, 0, 0.34, 0, 0.17, 0.01)
  for (let i = 0; i < 13; i++) {
    const b = group(g, '')
    b.rotation.y = i * 2.4
    const h = 0.54 + (i % 5) * 0.096
    line(b, '#476037', 0.006, [0, 0.31, 0], [0.05, h - 0.07, 0], [0.2, h, 0])
    egg(b, ['#3c6743', '#61854b', '#284e3b'][i % 3], 0.21, h, 0, 0.24, 0.031, 0.086).rotation.z =
      (i % 5) * 0.26 - 0.37
  }
}

export function chair(p, x, z) {
  const g = group(p, '', x, 0, z)
  box(g, walnut, 0, 0.441, 0, 0.46, 0.045, 0.45)
  box(g, '#af6a43', 0, 0.466, 0, 0.445, 0.022, 0.45)
  for (const k of [-1, 1]) {
    for (const j of [-1, 1]) cyl(g, walnut, k * 0.19, 0.22, j * 0.19, 0.024, 0.44, 0.018)
    cyl(g, walnut, 0.21, 0.745, k * 0.19, 0.022, 0.62)
  }
  for (let i = -3; i <= 3; i++) cyl(g, walnut, 0.213, 0.75, i * 0.05, 0.009, 0.52)
  box(g, walnut, 0.21, 1.02, 0, 0.045, 0.09, 0.46)
}

export function desk(p, x, z, c = walnut) {
  box(p, c, x, 0.704, z, 0.72, 0.052, 1.75)
  box(p, gold, x, 0.69, z, 0.728, 0.005, 1.756)
  for (const k of [-1, 1])
    for (const j of [-1, 1]) cyl(p, c, x + k * 0.29, 0.34, z + j * 0.79, 0.043, 0.68, 0.023)
  for (const j of [-1, 1]) box(p, c, x, 0.602, z + j * 0.652, 0.57, 0.18, 0.44)
}

export function mirror(p, x, z) {
  const g = group(p, '', x, 0.74, z)
  cyl(g, gold, 0, 0, 0, 0.105, 0.02)
  cyl(g, gold, 0, 0.12, 0, 0.009, 0.24)
  ring(g, gold, 0, 0.32, 0, 0.162, 0.012)
  cyl(g, '#c4d8da', 0, 0.32, 0, 0.161, 0.01, 0.161, 48).rotation.x = pi / 2
  for (const a of [-0.055, -0.02, 0.048])
    box(g, '#eef6f4', a, 0.325, 0.006, 0.009, 0.21, 0.001).rotation.z = -0.46
  g.rotation.y = 0.95
}

export function tools(p, x, z) {
  cyl(p, gold, x, 0.785, z, 0.049, 0.11)
  for (let i = -3; i <= 3; i++) {
    const brush = group(p, '', x, 0.805, z)
    brush.rotation.z = i * 0.17
    cyl(brush, ink, 0, 0.064, 0, 0.005, 0.15)
    cyl(brush, gold, 0, 0.137, 0, 0.006, 0.03)
    egg(brush, walnut, 0, 0.16, 0, 0.011, 0.022, 0.011)
  }
  for (let i = 0; i < 3; i++) {
    cyl(p, ['#481c1b', '#a44d45', '#332128'][i], x + i * 0.065, 0.765, z + 0.11, 0.022, 0.068)
    cyl(p, gold, x + i * 0.065, 0.816, z + 0.11, 0.016, 0.034)
  }
}

export function mannequinBust(p, x, y, z, rotY = 1.25) {
  const g = group(p, 'Mannequin', x, y, z)
  g.rotation.y = rotY
  // Weighted brushed-gold stand + anatomical ivory neck/bust + subtle sculpted face
  cyl(g, gold, 0, 0.01, 0, 0.075, 0.02)
  cyl(g, gold, 0, 0.055, 0, 0.012, 0.08)
  cyl(g, '#e9cbb6', 0, 0.135, 0, 0.042, 0.11, 0.052)
  const head = egg(g, '#f0d4bf', 0, 0.255, 0.005, 0.078, 0.105, 0.086)
  head.rotation.x = -0.14
  egg(g, '#f0d4bf', 0, 0.238, 0.088, 0.012, 0.022, 0.016)
  for (const k of [-1, 1]) {
    line(g, '#4a2f27', 0.0032, [k * 0.014, 0.275, 0.081], [k * 0.034, 0.285, 0.076], [k * 0.054, 0.274, 0.064])
    line(g, '#4a2f27', 0.0022, [k * 0.018, 0.254, 0.082], [k * 0.035, 0.256, 0.079], [k * 0.05, 0.252, 0.069])
  }
  line(g, '#b65b55', 0.003, [-0.021, 0.206, 0.08], [0, 0.204, 0.085], [0.021, 0.206, 0.08])
  return g
}

export function pmuDeviceStand(p, x, y, z) {
  const g = group(p, 'PmuPen', x, y, z)
  cyl(g, ink, 0, 0.012, 0, 0.046, 0.024, 0.052)
  cyl(g, gold, 0, 0.026, 0, 0.042, 0.004)
  const pen = group(g, '', 0, 0.068, 0)
  pen.rotation.z = -0.34
  cyl(pen, '#16283e', 0, 0, 0, 0.011, 0.135, 0.012)
  cyl(pen, gold, 0, -0.058, 0, 0.012, 0.016, 0.009)
  cyl(pen, gold, 0, 0.062, 0, 0.012, 0.014)
  cyl(pen, '#d8e3ee', 0, -0.076, 0, 0.0025, 0.024, 0.001)
  return g
}
