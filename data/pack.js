// A pack is a ZIP file with one PET practice test: papers, answers, pictures and recordings.
// Teachers and learners load their own files, in the browser or into the classroom server.
// No pack belongs to this repository.
import { testParts, gradeBooster } from './booster.js'

// Packs 1–8 have today's exam, and packs 9–12 the exam before 2020.
export const packTests = Array.from({ length: 12 }, (_, i) => ({
  id: -5004 - i, test: 12 + i, title: i < 8 ? 'PET Practice Test ' + (i + 1) : 'PET Extra Test ' + (i - 7),
}))
export const missingPack = (test) =>
  'Bài này dùng gói đề ' + packTests[test - 12].title + '. Vào Luyện đề của PET, chọn Nạp gói đề rồi mở lại bài.'

// The parts have names as R1, W2, L4 and S3 in the pack. A part of Listening without its recording says so: audio: null.
const partsOf = (pack, skill) => testParts(11 + pack.number, skill).map((part) => {
  const { paper, keys, script, sample, audio } = pack.parts[part.skill[0] + part.num] || {}
  return { ...part, paper, keys, script, sample, audio: audio === null ? null : part.audio }
})
const pictures = (paper) => (JSON.stringify(paper).match(/"[a-z0-9]+\.webp"/g) || []).map((x) => x.slice(1, -1))

export const packPapers = (pack, skill) => partsOf(pack, skill).map((part) => part.paper)
export const packFiles = (pack, skill) => partsOf(pack, skill)
  .flatMap(({ paper, audio }) => [...pictures(paper), ...(audio ? [audio] : [])])
// Only for the review of a submitted attempt.
export const packSolutions = (pack, skill) => ({
  scripts: partsOf(pack, skill).map((part) => part.script),
  samples: partsOf(pack, skill).map((part) => part.sample),
})
export function gradePack(pack, skill, answers) {
  const keys = partsOf(pack, skill).filter((part) => !part.manual)
    .flatMap((part) => part.ids.map((id, i) => [id, part.keys[i]]))
  return gradeBooster({ keys: Object.fromEntries(keys) }, answers)
}

const fail = (message) => {
  throw Object.assign(new Error(message), { status: 400 })
}
const unreadable = 'Không đọc được gói đề. Hãy tải lại tệp rồi thử lần nữa.'
const view = async (blob) => new DataView(await blob.arrayBuffer())

// The files of a ZIP, from the list at its end.
async function contents(zip) {
  const files = new Map()
  const end = await view(zip.slice(-65557))
  let at = end.byteLength - 22
  while (at >= 0 && end.getUint32(at, true) !== 0x06054b50) at--
  if (at < 0) return files
  const start = end.getUint32(at + 16, true)
  const list = await view(zip.slice(start, start + end.getUint32(at + 12, true)))
  for (let p = 0; p + 46 <= list.byteLength && list.getUint32(p, true) === 0x02014b50;) {
    const length = list.getUint16(p + 28, true)
    files.set(new TextDecoder().decode(new Uint8Array(list.buffer, p + 46, length)), {
      deflated: list.getUint16(p + 10, true) === 8, size: list.getUint32(p + 20, true), at: list.getUint32(p + 42, true),
    })
    p += 46 + length + list.getUint16(p + 30, true) + list.getUint16(p + 32, true)
  }
  return files
}
async function extract(zip, { deflated, size, at }, type) {
  const head = await view(zip.slice(at, at + 30))
  const start = at + 30 + head.getUint16(26, true) + head.getUint16(28, true)
  const data = zip.slice(start, start + size)
  const plain = deflated ? new Response(data.stream().pipeThrough(new DecompressionStream('deflate-raw'))) : data
  return new Blob([await plain.arrayBuffer()], { type })
}

function complete(pack) {
  if (pack?.format !== 'ket-builder-pack' || pack.version !== 1) return false
  if (!Number.isInteger(pack.number) || !packTests[pack.number - 1] || !pack.parts) return false
  return partsOf(pack).every(({ paper, manual, sample, ids, keys, skill, script }) => paper && (manual ? sample
    : keys?.length === ids.length && keys.every((list) => list.length && list.every((key) => typeof key === 'string')) &&
      (skill !== 'Listening' || (typeof script?.text === 'string' && script.hints?.length === ids.length))))
}

// A pack also opens after someone unpacked it and zipped the folder again.
export const readPack = (zip) => open(zip).catch((error) => (error.status ? Promise.reject(error) : fail(unreadable)))
async function open(zip) {
  const files = await contents(zip)
  const main = [...files.keys()].find((name) => /(^|\/)pack\.json$/.test(name) && !name.startsWith('__MACOSX/'))
  if (!main) fail('Tệp này không phải gói đề hoặc chưa tải xong. Hãy chọn tệp .zip của gói đề, không giải nén.')
  const pack = await extract(zip, files.get(main)).then((blob) => blob.text()).then(JSON.parse).catch(() => null)
  if (!complete(pack)) fail(unreadable)
  const found = []
  for (const name of new Set(packFiles(pack))) {
    const entry = files.get(main.slice(0, -9) + name)
    if (!entry) fail('Gói đề thiếu tệp ' + name + '. Hãy tải lại tệp rồi thử lần nữa.')
    found.push([name, await extract(zip, entry, name.endsWith('.mp3') ? 'audio/mpeg' : 'image/webp')])
  }
  return { pack, files: found }
}
