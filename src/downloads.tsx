import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { DownloadSection } from './DownloadSection'
import { SiteShell } from './SiteShell'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteShell page="downloads">
      <section className="section" aria-labelledby="downloads-title">
        <div className="container">
          <div className="section-sheet section-grid">
            <div className="section-head">
              <h1 id="downloads-title">下载</h1>
              <p>选择游戏版本和发布渠道，再勾选要下载的模组文件。</p>
            </div>
            <div className="section-body">
              <DownloadSection />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  </StrictMode>,
)
