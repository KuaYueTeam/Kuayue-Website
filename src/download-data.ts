export const downloadMods = [
  { id: 'lattice', name: 'Lattice', mavenPath: 'cn/kycraft/lattice/lattice' },
  { id: 'kuayue', name: 'KuaYue', mavenPath: 'cn/kycraft/kuayue/kuayue' },
] as const

export type DownloadMod = (typeof downloadMods)[number]

export interface DownloadFile {
  name: string
  size: number
  url: string
  publishedAt: number
}
