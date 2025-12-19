import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const STORE_PATH = path.resolve(__dirname, "..", "data", "cloud-uploads.json")

async function readStore() {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8")
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function writeStore(items) {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true })
  await fs.writeFile(STORE_PATH, JSON.stringify(items, null, 2), "utf8")
}

export async function listCloudUploads() {
  return readStore()
}

export async function addCloudUpload(record) {
  const items = await readStore()
  const next = [record, ...items].slice(0, 500)
  await writeStore(next)
  return record
}
