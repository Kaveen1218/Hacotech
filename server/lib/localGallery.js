import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const allowedExt = new Set([".jpg", ".jpeg", ".png", ".webp"])

export async function listLocalGalleryImages() {
  const galleryDir = path.resolve(__dirname, "..", "..", "public", "gallery")

  let entries
  try {
    entries = await fs.readdir(galleryDir, { withFileTypes: true })
  } catch {
    return []
  }

  const files = entries
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .filter((name) => allowedExt.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b))

  return files.map((filename) => ({
    id: `local:${filename}`,
    url: `/gallery/${filename}`,
    name: filename,
    createdAt: null,
  }))
}
