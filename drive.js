import http from 'node:http'
import { parse } from 'node-html-parser'
// Node 24 fetch otherwise ignores the managed Cloud proxy configuration.
if (process.env.HTTPS_PROXY || process.env.https_proxy) http.setGlobalProxyFromEnv?.()

export const folderId = '1d5RvVaGGuXR7UKG3hQB99F9pjvF2yhov'

export function driveID(input) {
  const url = String(input || '').trim()
  if (/^[a-zA-Z0-9_-]{10,150}$/.test(url)) return url
  const match = url.match(
    /^https:\/\/drive\.google\.com\/(?:file\/d\/|(?:open|uc)\?id=)([\w-]{10,150})(?:[/?&]|$)/,
  )
  return match?.[1]
}
export function listTracks(html) {
  const entries = parse(html).querySelectorAll('.flip-entry, [data-id]')
  const files = new Map()
  for (const entry of entries) {
    const id =
      driveID(entry.getAttribute('data-id') || entry.id?.replace(/^entry-/, '')) ||
      driveID(entry.querySelector('a')?.getAttribute('href'))
    const title = entry.querySelector('.flip-entry-title, [data-tooltip]')?.text || entry.text
    const name = title.trim().match(/^.{1,200}?\.mp3\b/i)?.[0]
    if (id && name) files.set(id, { id, name })
  }
  return [...files.values()].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
}
async function download(url, limit) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) })
    if (!res.ok) throw Error()
    const data = []
    let length = 0
    for await (const chunk of res.body) {
      length += chunk.length
      if (length > limit) throw Error()
      data.push(chunk)
    }
    return Buffer.concat(data)
  } catch {
    throw Object.assign(
      new Error('Không thể đọc Google Drive. Kiểm tra quyền chia sẻ và kết nối hoặc tải MP3 từ máy.'),
      { status: 502 },
    )
  }
}
export async function listFolder() {
  const bytes = await download(
    'https://drive.google.com/embeddedfolderview?id=' + folderId,
    4 * 1024 * 1024,
  )
  return listTracks(bytes.toString())
}
export function downloadTrack(id) {
  return download(
    'https://drive.usercontent.google.com/download?export=download&id=' + encodeURIComponent(id),
    60 * 1024 * 1024,
  )
}
