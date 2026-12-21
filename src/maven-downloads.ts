import type { DownloadFile, DownloadMod } from './download-data'

const mavenOrigin = 'https://maven.kycraft.cn'
const repository = 'nightly'
const maxFilesPerMod = 5
const concurrentLookups = 6

interface MavenPage<T> {
  items: T[]
  nextCursor: string | null
}

interface MavenRepository {
  id: string
  slug: string
}

type MavenEntry = {
  name: string
  path: string
} & (
  | { kind: 'directory' }
  | { kind: 'file'; size: number; updatedAt: number }
)

async function* mavenPages<T>(path: string, signal: AbortSignal, prefix?: string) {
  const url = new URL(`/api/v1/repositories${path}`, mavenOrigin)
  url.searchParams.set('limit', '100')
  if (prefix) url.searchParams.set('prefix', prefix)

  let cursor: string | null = null
  do {
    if (cursor) url.searchParams.set('cursor', cursor)
    const response = await fetch(url, { cache: 'no-store', credentials: 'omit', signal })
    if (!response.ok) throw new Error(`Maven returned ${response.status}`)

    const page = (await response.json()) as MavenPage<T>
    yield page.items
    cursor = page.nextCursor
  } while (cursor)
}

export async function findNightlyRepositoryId(signal: AbortSignal) {
  for await (const repositories of mavenPages<MavenRepository>('', signal)) {
    const match = repositories.find(({ slug }) => slug === repository)
    if (match) return match.id
  }

  throw new Error('Nightly repository is unavailable')
}

async function findJar(
  entriesPath: string,
  mod: DownloadMod,
  version: MavenEntry,
  signal: AbortSignal,
): Promise<DownloadFile | undefined> {
  const name = `${mod.id}-${version.name}.jar`
  const path = `${version.path}/${name}`

  for await (const entries of mavenPages<MavenEntry>(entriesPath, signal, version.path)) {
    const jar = entries.find((entry) => entry.kind === 'file' && entry.path === path)
    if (jar?.kind === 'file') {
      return {
        name,
        size: jar.size,
        url: `${mavenOrigin}/maven/${repository}/${path.split('/').map(encodeURIComponent).join('/')}`,
        publishedAt: jar.updatedAt,
      }
    }
  }
}

export async function fetchLatestDownloads(repositoryId: string, mod: DownloadMod, signal: AbortSignal) {
  const entriesPath = `/${encodeURIComponent(repositoryId)}/entries`
  const files: DownloadFile[] = []

  for await (const entries of mavenPages<MavenEntry>(entriesPath, signal, mod.mavenPath)) {
    const versions = entries.filter(({ kind }) => kind === 'directory')
    for (let offset = 0; offset < versions.length; offset += concurrentLookups) {
      const batch = versions.slice(offset, offset + concurrentLookups)
      const jars = await Promise.all(batch.map((version) => findJar(entriesPath, mod, version, signal)))
      for (const jar of jars) {
        if (jar) files.push(jar)
      }
    }
  }

  return files
    .sort((a, b) => b.publishedAt - a.publishedAt || a.name.localeCompare(b.name))
    .slice(0, maxFilesPerMod)
}
