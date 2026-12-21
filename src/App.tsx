import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  gameplayFeatures,
  rollingStock,
  type PageSectionKey,
  type StockCategory,
} from './data'
import {
  setActiveSection,
  setHeroElement,
} from './railwayStore'
import { GallerySection } from './GallerySection'
import { ShowcaseSection } from './ShowcaseSection'
import { SiteShell } from './SiteShell'

const TrainBackdrop = lazy(() => import('./TrainBackdrop'))

type Filter = '全部' | StockCategory

const filters: Filter[] = [
  '全部',
  '机车',
  '客车',
  '动车组',
  '货车',
  '转向架',
]

function Hero() {
  const setHeroRef = useCallback((el: HTMLElement | null) => {
    setHeroElement(el)
  }, [])

  return (
    <section className="hero" id="top" ref={setHeroRef} aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-stage-spacer" aria-hidden="true" />

        <div className="hero-card">
          <h1 id="hero-title">
            跨越中国铁路的
            <br />
            每段里程
          </h1>
          <text className="hero-lead">
            基于Minecraft1.21.1与机械动力的中国铁路风格模组。
          </text><br></br>
          <text className="hero-lead">
            还原第六次全国铁路大提速与中国铁路历史上的经典机车与客车，以及各种经典的中国铁路设施，在游戏中重新感受记忆里的跨越速度。
          </text>
          <div className="hero-actions">
            <a href="#example" className="btn btn-primary">
              机车展示
            </a>
            <a href="#stock" className="btn btn-secondary">
              车辆图鉴
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="section reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-sheet section-grid">
          <div className="section-head">
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="section-body">{children}</div>
        </div>
      </div>
    </section>
  )
}

function StockTable() {
  const [filter, setFilter] = useState<Filter>('全部')

  const counts = useMemo(
    () => ({
      全部: rollingStock.length,
      机车: rollingStock.filter((r) => r.category === '机车').length,
      客车: rollingStock.filter((r) => r.category === '客车').length,
      动车组: rollingStock.filter((r) => r.category === '动车组').length,
      货车: rollingStock.filter((r) => r.category === '货车').length,
      转向架: rollingStock.filter((r) => r.category === '转向架').length
    }),
    [],
  )

  const rows = useMemo(
    () => (filter === '全部' ? rollingStock : rollingStock.filter((r) => r.category === filter)),
    [filter],
  )

  return (
    <div className="table-wrap">
      <div className="filters" role="group" aria-label="按图鉴分类筛选">
        {filters.map((item) => {
          const active = filter === item
          return (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={active}
              onClick={() => setFilter(item)}
            >
              {item} ({counts[item]})
            </button>
          )
        })}
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th scope="col">型号</th>
              <th scope="col">名称</th>
              <th scope="col">分类</th>
              <th scope="col">说明</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.code}>
                <th scope="row" className="mono">
                  {row.code}
                </th>
                <td>{row.name}</td>
                <td>{row.category}</td>
                <td>{row.kind}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function App() {
  const progressRef = useRef<HTMLDivElement>(null)
  const scrimOuterRef = useRef<HTMLDivElement>(null)
  const scrimInnerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sectionIds: PageSectionKey[] = [
      'top',
      'features',
      'example',
      'gallery',
      'stock',
    ]
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const visibleRatios = new Map<PageSectionKey, number>()

    const pickActiveSection = () => {
      let bestId: PageSectionKey | null = null
      let bestScore = -1
      for (const id of sectionIds) {
        const score = visibleRatios.get(id) ?? -1
        if (score > bestScore) {
          bestScore = score
          bestId = id
        }
      }
      if (bestId) {
        setActiveSection(bestId)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as PageSectionKey
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRect.height)
          } else {
            visibleRatios.delete(id)
          }
        }
        pickActiveSection()
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const el of sections) {
      observer.observe(el)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()')
    const supportsScrollytelling = CSS.supports(
      '(animation-timeline: scroll()) and (animation-range: 0% 100%)',
    )
    const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)')

    let scrollRaf: number | null = null
    const bar = progressRef.current
    const scrimOuter = scrimOuterRef.current
    const scrimInner = scrimInnerRef.current

    const needsProgressFallback = !motionReduced && !supportsScrollTimeline && Boolean(bar)
    const needsScrimJs = motionReduced || !supportsScrollytelling

    if (needsScrimJs && scrimOuter && scrimInner) {
      scrimOuter.dataset.fallback = 'true'
      scrimInner.dataset.fallback = 'true'
    }
    if (needsProgressFallback && bar) {
      bar.dataset.fallback = 'true'
    }

    const updateScrollEffects = () => {
      scrollRaf = null
      if (needsProgressFallback && bar) {
        const doc = document.documentElement
        const max = doc.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        bar.style.transform = `scaleX(${ratio})`
      }

      if (needsScrimJs && scrimOuter && scrimInner) {
        const vh = window.innerHeight || 720
        const hero = document.getElementById('top')
        const portal = document.querySelector<HTMLElement>('.showcase-portal')

        let outerOpacity = 1
        if (hero) {
          const hr = hero.getBoundingClientRect()
          if (motionReduced) {
            outerOpacity = hr.bottom > vh * 0.45 ? 0 : 1
          } else {
            const t = Math.min(1, Math.max(0, (vh * 0.65 - hr.bottom) / (vh * 0.45)))
            outerOpacity = t
          }
        }

        let innerOpacity = 0.68
        if (portal) {
          const pr = portal.getBoundingClientRect()
          if (motionReduced) {
            const centered = pr.top < vh * 0.72 && pr.bottom > vh * 0.25
            innerOpacity = centered ? 0 : 0.68
          } else {
            const enterDist = vh - pr.top
            const exitDist = pr.bottom
            const visibleSpan = Math.min(enterDist, exitDist)
            const clearRatio = Math.min(1, Math.max(0, visibleSpan / (vh * 0.35)))
            innerOpacity = 0.68 * (1 - clearRatio)
          }
        }

        scrimOuter.style.opacity = String(outerOpacity)
        scrimInner.style.opacity = String(innerOpacity)
      }
    }

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateScrollEffects)
      }
    }

    if (needsProgressFallback || needsScrimJs) {
      updateScrollEffects()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    }

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    let revealObserver: IntersectionObserver | null = null

    if (!motionReduced && !supportsViewTimeline && revealEls.length > 0) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              revealObserver?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -4% 0px' },
      )
      for (const el of revealEls) {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add('is-visible')
        } else {
          el.classList.add('reveal-fallback')
          revealObserver.observe(el)
        }
      }
    }

    if (!CSS.supports('animation-delay: calc(sibling-index() * 0.1s)')) {
      for (const list of document.querySelectorAll<HTMLElement>('.stagger-group')) {
        Array.from(list.children).forEach((child, idx) => {
          if (child instanceof HTMLElement) {
            child.style.setProperty('--sibling-index', String(idx + 1))
          }
        })
      }
    }

    return () => {
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      revealObserver?.disconnect()
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <Suspense fallback={null}>
        <TrainBackdrop />
      </Suspense>
      <div className="backdrop-scrim" ref={scrimOuterRef} aria-hidden="true">
        <div className="backdrop-scrim-inner" ref={scrimInnerRef} />
      </div>

      <SiteShell>
        <Hero />

        <Section
          id="features"
          title="核心玩法"
          description="围绕真实中国铁路的搭建与运转体验设计，兼顾车辆细化拼装、线路供电与联锁调度。"
        >
          <div className="cards stagger-group">
            {gameplayFeatures.map((feat, idx) => (
              <article key={feat.title} className="card stagger-item">
                <header className="card-head">
                  <h3>{feat.title}</h3>
                  <span className="card-index mono" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </header>
                <p>{feat.summary}</p>
                <p className="card-detail">{feat.detail}</p>
              </article>
            ))}
          </div>
        </Section>

        <ShowcaseSection />

        <GallerySection />

        <Section
          id="stock"
          title="模组内容"
          description="机车，客车，转向架等"
        >
          <StockTable />
        </Section>
      </SiteShell>
    </>
  )
}
export default App
