import { config } from 'dotenv'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')

config({ path: resolve(projectRoot, '.env') })

const port = Number(process.env.PORT ?? 3000)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535')
}

export const env = {
  host: process.env.HOST ?? '127.0.0.1',
  port,
  databasePath: resolve(
    projectRoot,
    process.env.DATABASE_PATH ?? './data/storage.sqlite',
  ),
}
