import { spawn } from 'node:child_process'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const backendPath = fileURLToPath(new URL('./index.js', import.meta.url))
const vitePath = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const common = {
  cwd: projectRoot,
  stdio: 'inherit',
}

const processes = [
  spawn(process.execPath, [backendPath], {
    ...common,
    env: {
      ...process.env,
      API_PORT: process.env.API_PORT || '3001',
      HOST: process.env.HOST || '127.0.0.1',
    },
  }),
  spawn(process.execPath, [vitePath, '--host'], {
    ...common,
    env: process.env,
  }),
]

let stopping = false
function stop(exitCode) {
  if (stopping) return
  stopping = true
  process.exitCode = exitCode
  for (const child of processes) {
    if (!child.killed) child.kill()
  }
}

for (const child of processes) {
  child.on('error', (error) => {
    console.error(`Development process failed: ${error.message}`)
    stop(1)
  })
  child.on('exit', (code) => {
    if (!stopping) stop(code || 0)
  })
}

process.on('SIGINT', () => stop(0))
process.on('SIGTERM', () => stop(0))
