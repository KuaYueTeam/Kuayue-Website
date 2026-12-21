import { useEffect, useState, type ReactNode } from 'react'
import { KASUGA_URL, REPO_URL } from './data'

function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(
    () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    }
    window.addEventListener('kuayue-theme-change', syncTheme)
    return () => window.removeEventListener('kuayue-theme-change', syncTheme)
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.dataset.theme = nextTheme
    root.dataset.themeSetting = nextTheme
    root.style.colorScheme = nextTheme
    try {
      localStorage.setItem('kuayue-theme', nextTheme)
    } catch {
      // The current page theme still works if storage is unavailable.
    }
    window.dispatchEvent(new Event('kuayue-theme-change'))
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={theme === 'dark' ? '切换为浅色模式' : '切换为深色模式'}
      title={theme === 'dark' ? '切换为浅色模式' : '切换为深色模式'}
      onClick={toggleTheme}
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        </svg>
      )}
    </button>
  )
}

export function SiteShell({
  children,
  page = 'home',
}: {
  children: ReactNode
  page?: 'home' | 'downloads' | 'blogs'
}) {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        跳至主要内容
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href={page === 'home' ? '#top' : import.meta.env.BASE_URL} className="brand">
            KuaYue 跨越
          </a>
          <nav className="site-nav" aria-label="主导航">
            <a
              href={`${import.meta.env.BASE_URL}downloads/`}
              aria-current={page === 'downloads' ? 'page' : undefined}
            >
              下载
            </a>
            <a
              href={`${import.meta.env.BASE_URL}blogs/`}
              aria-current={page === 'blogs' ? 'page' : undefined}
            >
              博客
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <ThemeToggle />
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
