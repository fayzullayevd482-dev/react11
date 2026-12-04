import { Buffer } from 'node:buffer'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distRoot = path.join(projectRoot, 'dist')
const maxRequestBytes = 12 * 1024 * 1024

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(payload))
}

async function readRequestBody(request) {
  const chunks = []
  let totalBytes = 0
  let tooLarge = false

  for await (const chunk of request) {
    totalBytes += chunk.length
    if (totalBytes > maxRequestBytes) {
      tooLarge = true
      chunks.length = 0
    } else if (!tooLarge) {
      chunks.push(chunk)
    }
  }

  if (tooLarge) return null
  return Buffer.concat(chunks)
}

async function editImage(request, response) {
  if (request.method !== 'POST') {
    return sendJson(response, 405, { error: 'Faqat POST so‘rovi qabul qilinadi.' })
  }

  const apiKey = process.env.POLLINATIONS_API_KEY
  if (!apiKey) {
    return sendJson(response, 503, {
      error: 'Serverda POLLINATIONS_API_KEY sozlanmagan.',
    })
  }

  const contentType = request.headers['content-type'] || ''
  if (!/^multipart\/form-data;\s*boundary=/i.test(contentType)) {
    return sendJson(response, 415, {
      error: 'Rasm tahrirlash uchun multipart/form-data talab qilinadi.',
    })
  }

  const declaredLength = Number(request.headers['content-length'] || 0)
  if (declaredLength > maxRequestBytes) {
    request.resume()
    return sendJson(response, 413, { error: 'Yuborilgan rasm hajmi juda katta.' })
  }

  let body
  try {
    body = await readRequestBody(request)
  } catch (error) {
    console.error(`[api/edit-image] Request body read failed: ${error.message}`)
    return sendJson(response, 400, { error: 'Rasm so‘rovini o‘qib bo‘lmadi.' })
  }
  if (!body) {
    return sendJson(response, 413, { error: 'Yuborilgan rasm hajmi juda katta.' })
  }

  try {
    const upstream = await fetch('https://gen.pollinations.ai/v1/images/edits', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': contentType,
        Accept: 'application/json',
      },
      body,
      signal: AbortSignal.timeout(120_000),
    })
    const responseBody = await upstream.text()
    response.writeHead(upstream.status, {
      'Cache-Control': 'no-store',
      'Content-Type': upstream.headers.get('content-type') || 'application/json',
    })
    response.end(responseBody)
  } catch (error) {
    const status = error.name === 'TimeoutError' ? 504 : 502
    console.error(`[api/edit-image] Pollinations request failed (${status}): ${error.message}`)
    sendJson(response, status, {
      error: status === 504
        ? 'Rasm tahrirlash vaqti tugadi. Qayta urinib ko‘ring.'
        : 'Rasm tahrirlash xizmatiga ulanib bo‘lmadi.',
    })
  }
}

async function serveStatic(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return sendJson(response, 405, { error: 'Faqat GET so‘rovi qabul qilinadi.' })
  }

  let filePath
  try {
    const decodedPath = decodeURIComponent(pathname)
    filePath = path.resolve(distRoot, `.${decodedPath === '/' ? '/index.html' : decodedPath}`)
  } catch {
    return sendJson(response, 400, { error: 'Noto‘g‘ri manzil.' })
  }

  if (filePath !== distRoot && !filePath.startsWith(`${distRoot}${path.sep}`)) {
    return sendJson(response, 403, { error: 'Manzilga ruxsat yo‘q.' })
  }

  let file
  try {
    const fileInfo = await stat(filePath)
    if (!fileInfo.isFile()) throw new Error('Requested path is not a file')
    file = await readFile(filePath)
  } catch {
    if (path.extname(filePath)) {
      return sendJson(response, 404, { error: 'Fayl topilmadi.' })
    }
    try {
      file = await readFile(path.join(distRoot, 'index.html'))
      filePath = path.join(distRoot, 'index.html')
    } catch (error) {
      console.error(`[server] Built application unavailable: ${error.message}`)
      return sendJson(response, 503, { error: 'Sayt build qilinmagan. Avval npm run build bajaring.' })
    }
  }

  response.writeHead(200, {
    'Cache-Control': path.basename(filePath) === 'index.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    'Content-Length': file.length,
    'Content-Type': contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
  })
  response.end(request.method === 'HEAD' ? undefined : file)
}

const server = createServer(async (request, response) => {
  let pathname
  try {
    pathname = new URL(request.url, 'http://localhost').pathname
  } catch {
    return sendJson(response, 400, { error: 'Noto‘g‘ri so‘rov manzili.' })
  }

  if (pathname === '/api/edit-image') return editImage(request, response)
  if (pathname.startsWith('/api/')) {
    return sendJson(response, 404, { error: 'API manzili topilmadi.' })
  }
  return serveStatic(request, response, pathname)
})

const port = Number(process.env.PORT || process.env.API_PORT || 3001)
const host = process.env.HOST || '0.0.0.0'
server.listen(port, host, () => {
  console.log(`AI image backend listening on http://${host}:${port}`)
})
