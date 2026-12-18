import { mkdirSync, writeFileSync, readFileSync, statSync } from 'node:fs'
import { dirname } from 'node:path'
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { meshopt, dedup, prune, weld } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'
import { actions, character } from './characters.mjs'
import * as sets from './sets.mjs'

// GLTFExporter requires the browser FileReader interface for its binary buffer.
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.encoder': MeshoptEncoder,
  'meshopt.decoder': MeshoptDecoder,
})
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready])

// Batch static geometry by material in the local space of each moving joint.
function batch(parent) {
  const batches = new Map(), nodes = []
  function collect(o) {
    if (o.name && !o.isMesh) {
      nodes.push(o)
      return
    }
    if (o.isMesh) {
      const matrix = parent.matrixWorld.clone().invert().multiply(o.matrixWorld)
      const geom = o.geometry.clone().applyMatrix4(matrix)
      geom.deleteAttribute('uv')
      if (!batches.has(o.material)) batches.set(o.material, [])
      batches.get(o.material).push(geom)
    } else {
      o.children.forEach(collect)
    }
  }
  parent.children.forEach(collect)
  for (const child of nodes) batch(child)
  parent.clear()
  for (const child of nodes) parent.add(child)
  for (const [mat, geos] of batches) parent.add(new T.Mesh(mergeGeometries(geos), mat))
}

const manifest = {
  models: {},
  posters: {
    chennai: '/academy-3d/fallback/chennai.webp',
    classroom: '/academy-3d/fallback/classroom.webp',
    graduation: '/academy-3d/fallback/graduation.webp',
    home: '/academy-3d/fallback/home.webp',
    reception: '/academy-3d/fallback/reception.webp',
  },
  textures: {
    crest: '/academy-3d/textures/map-academy-crest.webp',
    classroomScreen: '/academy-3d/textures/classroom-screen.webp',
    browPracticeSheet: '/academy-3d/textures/brow-practice-sheet.webp',
    sketchbookPage: '/academy-3d/textures/sketchbook-page.webp',
    chennaiSignboard: '/academy-3d/textures/chennai-signboard.webp',
  },
}

const staging = 'test-results/academy-build/'
const prepare = process.argv.includes('--prepare')
mkdirSync(staging, { recursive: true })
if (prepare) writeFileSync(staging + 'clips.json', JSON.stringify(actions().map(c => c.toJSON())))

async function save(name, root, animations = []) {
  root.updateMatrixWorld(true)
  batch(root)
  const path = '/academy-3d/models/' + name + '.glb'
  const file = 'public' + path
  mkdirSync(dirname(file), { recursive: true })
  const stem = staging + name.split('/').pop()
  if (prepare) {
    const glb = await new GLTFExporter().parseAsync(root, { binary: true })
    writeFileSync(stem + '.glb', new Uint8Array(glb))
    return
  }
  const doc = await io.readBinary(readFileSync(stem + '-blender.glb'))
  await doc.transform(dedup(), weld(), prune({ keepLeaves: true }), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 16 }))
  await io.write(file, doc)
  const check = (await io.read(file)).getRoot()
  if (!check.listMeshes().length || check.listAnimations().length !== animations.length || (animations.length && !check.listSkins().length)) {
    throw Error(name)
  }
  manifest.models[name.split('/').pop()] = path
  console.log(name, statSync(file).size, check.listMeshes().length, 'meshes', check.listAnimations().length, 'clips')
}

const allClips = actions()
for (const name of ['student', 'mentor']) await save('characters/' + name, character(name === 'mentor'), allClips)
for (const [slug, build] of Object.entries(sets)) {
  const root = new T.Group()
  build(root)
  await save(slug + '/' + slug, root)
}

if (!prepare) writeFileSync('public/academy-3d/manifest.json', JSON.stringify(manifest, null, 2) + '\n')
