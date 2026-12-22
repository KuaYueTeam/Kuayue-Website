import { useEffect, useState } from 'react'
import { downloadMods, type DownloadFile, type DownloadMod } from './download-data'
import { fetchLatestDownloads, findNightlyRepositoryId } from './maven-downloads'

type DownloadState = { files: DownloadFile[] } | { error: true }
type ModId = DownloadMod['id']

const fileSize = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 })

export function DownloadSection() {
  const [downloads, setDownloads] = useState<Partial<Record<ModId, DownloadState>>>({})
  const [selection, setSelection] = useState<Partial<Record<ModId, DownloadFile>>>({})
  const [refreshCount, setRefreshCount] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(true)
  const selectedFiles = Object.entries(selection).filter((entry) => entry[1] !== undefined)

  useEffect(() => {
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20_000)])
    const repositoryId = findNightlyRepositoryId(signal)

    const requests = downloadMods.map(async (mod) => {
      const { id } = mod
      try {
        const files = await fetchLatestDownloads(await repositoryId, mod, signal)
        if (controller.signal.aborted) return
        setDownloads((current) => ({ ...current, [id]: { files } }))
        setSelection((current) => ({
          ...current,
          [id]: files.find((file) => file.url === current[id]?.url),
        }))
      } catch {
        if (controller.signal.aborted) return
        setDownloads((current) => ({ ...current, [id]: { error: true } }))
        setSelection((current) => ({ ...current, [id]: undefined }))
      }
    })

    void Promise.all(requests).then(() => {
      if (!controller.signal.aborted) setIsRefreshing(false)
    })

    return () => controller.abort()
  }, [refreshCount])

  function refreshDownloads() {
    setIsRefreshing(true)
    setRefreshCount((count) => count + 1)
  }

  function selectFile(mod: ModId, file?: DownloadFile) {
    setSelection((current) => ({ ...current, [mod]: file }))
  }

  function startDownloads() {
    for (const [mod, file] of selectedFiles) {
      if (!file) continue
      const link = document.createElement('a')
      link.href = file.url
      link.target = `download-target-${mod}`
      link.click()
    }
  }

  return (
    <div className="download-panel">
      <div className="download-filters">
        <label>
          游戏版本
          <select defaultValue="1.21.1">
            <option value="1.21.1">Minecraft 1.21.1</option>
          </select>
        </label>
        <label>
          发布渠道
          <select defaultValue="nightly">
            <option value="nightly">Nightly（测试版）</option>
            <option value="release" disabled>Release（即将开放）</option>
          </select>
        </label>
      </div>

      <div className="download-groups">
        {downloadMods.map(({ id, name }) => {
          const state = downloads[id]
          const files = state && 'files' in state ? state.files : []
          const status = !state ? '正在加载版本…'
            : 'error' in state ? '暂时无法加载版本，请刷新列表重试。'
            : files.length === 0 ? '暂无可下载的 Nightly 版本。'
            : null

          return (
            <fieldset className="download-group" key={id}>
              <legend>{name}</legend>
              {status && <p className="download-status" role="status">{status}</p>}
              {files.map((file, index) => (
                <label className="download-file" key={file.name}>
                  <input
                    type="radio"
                    name={`download-${id}`}
                    checked={selection[id] === file}
                    onChange={() => selectFile(id, file)}
                  />
                  <span className="download-filename">
                    <span className="mono">{file.name}</span>{' '}
                    {index === 0 && <span className="download-latest">最新</span>}
                  </span>
                  <small>{fileSize.format(file.size / 1_000_000)} MB</small>
                </label>
              ))}
              {files.length > 0 && (
                <label className="download-file">
                  <input
                    type="radio"
                    name={`download-${id}`}
                    checked={!selection[id]}
                    onChange={() => selectFile(id)}
                  />
                  暂不下载
                </label>
              )}
            </fieldset>
          )
        })}
      </div>

      <div className="download-requirements">
        <p><strong>运行要求</strong> Minecraft 1.21.1、NeoForge 21.1.268+、Create 6.0.10-280、LDLib2 2.2.1+。</p>
        <div className="download-dependencies">
          <a href="https://modrinth.com/mod/create" target="_blank" rel="noreferrer">Create 下载</a>
          <a href="https://modrinth.com/mod/ldlib" target="_blank" rel="noreferrer">LDLib2 下载</a>
        </div>
        <p>Nightly 为测试版，可能有未修复的问题。</p>
      </div>

      <div className="download-actions">
        <button type="button" className="btn btn-primary" disabled={isRefreshing || selectedFiles.length === 0} onClick={startDownloads}>
          开始下载
        </button>
        <button type="button" className="btn btn-secondary" disabled={isRefreshing} onClick={refreshDownloads}>
          {isRefreshing ? '正在刷新…' : '刷新列表'}
        </button>
      </div>
      {/* Separate download targets keep one JAR navigation from canceling the other. */}
      {downloadMods.map(({ id, name }) => (
        <iframe hidden key={id} name={`download-target-${id}`} title={`${name} 文件下载`} />
      ))}
    </div>
  )
}
