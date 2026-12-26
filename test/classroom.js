import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { spawn } from 'node:child_process'
import { once } from 'node:events'

// A classroom server on a free port, with its data in a new folder or in the folder of an earlier server.
export async function classroom(t, dir = mkdtempSync(tmpdir() + '/keyup-')) {
  const app = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, DATA_DIR: dir, PET_LIBRARY_DIR: dir + '/published', ADMIN_PASSWORD: '', PORT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  t.after(() => app.kill())
  const [ready] = await once(app.stdout, 'data')
  const url = 'http://127.0.0.1:' + String(ready).trim().split(' ').at(-1) + '/api/'
  function client() {
    let cookie = ''
    return async (path, body, status = 200) => {
      const headers = { 'X-KeyUp': '1', cookie }
      if (body) headers['Content-Type'] = body instanceof Blob ? body.type : 'application/json'
      const res = await fetch(url + path, {
        method: body ? 'POST' : 'GET',
        body: body instanceof Blob ? body : JSON.stringify(body),
        headers,
      })
      if (res.headers.has('set-cookie')) cookie = res.headers.get('set-cookie').split(';')[0]
      assert.equal(res.status, status, path)
      return res.headers.get('content-type').includes('json') ? res.json() : res.arrayBuffer()
    }
  }
  return { dir, client, app }
}
