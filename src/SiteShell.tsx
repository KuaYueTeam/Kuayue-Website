import type { ReactNode } from 'react'
import { KASUGA_URL, REPO_URL } from './data'

export function SiteShell({
  children,
  downloadsPage = false,
}: {
  children: ReactNode
  downloadsPage?: boolean
}) {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        跳至主要内容
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href={downloadsPage ? import.meta.env.BASE_URL : '#top'} className="brand">
            KuaYue 跨越
          </a>
          <nav className="site-nav" aria-label="主导航">
            <a
              href={`${import.meta.env.BASE_URL}downloads/`}
              aria-current={downloadsPage ? 'page' : undefined}
            >
              下载
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="section-sheet footer-inner">
            <p>KuaYue 跨越模组 · 适用 Minecraft 1.21.1 / NeoForge / Create</p>
            <p>
              <a href={REPO_URL} target="_blank" rel="noreferrer">
                KuaYue GitHub
              </a>
              {' · '}
              <a href={KASUGA_URL} target="_blank" rel="noreferrer">
                Lattice GitHub
              </a>
              {' · '}
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">
                粤ICP备2025464846号-1
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
