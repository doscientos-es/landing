import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export async function projectSourceRevision(file) {
  const text = await readFile(file, 'utf8')
  return createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex')
}

export function assertProjectSourceRevision(sourceRevision, currentRevision, id) {
  if (sourceRevision !== currentRevision)
    throw new Error(
      `Traducción pendiente de revisar: ${id}. Revisa la traducción y actualiza sourceRevision.`,
    )
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const id = process.argv[2]
  if (!id || !/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(id))
    throw new Error('Uso: node scripts/project-source-revision.mjs <slug-original>')
  const folder = path.join('src/content/projects', id)
  const files = await Promise.all(
    ['.md', '.mdx'].map(async (ext) => {
      try {
        return await projectSourceRevision(folder + ext)
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
        return null
      }
    }),
  )
  const matches = files.filter(Boolean)
  if (matches.length !== 1) throw new Error(`Se esperaba un único original para ${id}`)
  console.log(matches[0])
}
