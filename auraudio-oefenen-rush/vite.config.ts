import { fileURLToPath, URL } from 'node:url'
import type { IncomingMessage, ServerResponse } from 'node:http'

import { defineConfig, type Connect, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/**
 * Nep-API voor de verificatie, zodat je alle states lokaal kunt testen zonder backend.
 * - POST /api/verify       code 123456 = succes, andere code = 400 (foutmelding), na ±1,5 s (loading)
 * - POST /api/resend-code  stuurt "een nieuwe code" (204)
 */
const VALID_CODE = '123456'
const DELAY_MS = 1500

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => resolve(body))
  })
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

const handleVerify: Connect.NextHandleFunction = async (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { message: 'Method not allowed' })
  const body = await readBody(req)
  let code = ''
  try {
    code = String((JSON.parse(body) as { code?: unknown }).code ?? '')
  } catch {
    return sendJson(res, 400, { message: 'Ongeldige aanvraag' })
  }
  setTimeout(() => {
    if (code === VALID_CODE) sendJson(res, 200, { verified: true })
    else sendJson(res, 400, { message: 'Ongeldige code' })
  }, DELAY_MS)
}

const handleResend: Connect.NextHandleFunction = (req, res) => {
  if (req.method !== 'POST') return sendJson(res, 405, { message: 'Method not allowed' })
  setTimeout(() => {
    res.statusCode = 204
    res.end()
  }, DELAY_MS / 2)
}

function mockVerificationApi(): Plugin {
  const register = (middlewares: Connect.Server) => {
    middlewares.use('/api/verify', handleVerify)
    middlewares.use('/api/resend-code', handleResend)
  }
  return {
    name: 'mock-verification-api',
    configureServer: (server) => register(server.middlewares),
    configurePreviewServer: (server) => register(server.middlewares),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), mockVerificationApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
