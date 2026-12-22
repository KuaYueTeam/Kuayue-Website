import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useEffect, useRef, useState } from 'react'
import { blogPosts, defaultBlogCover, type BlogPost } from './blog-posts'
import { SiteShell } from './SiteShell'
import './blogs.css'

const blogsUrl = `${import.meta.env.BASE_URL}blogs/`
const dateFormatter = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'long', timeZone: 'UTC' })

function formatPost(post: BlogPost) {
  const body = DOMPurify.sanitize(marked.parse(post.markdown, { async: false }), {
    RETURN_DOM: true,
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style'],
    FORBID_ATTR: ['style'],
  })
  const firstImage = body?.querySelector<HTMLImageElement>('img[src]:not([src=""])')
  const imageSrc = firstImage?.getAttribute('src')
  const automaticCover = imageSrc
    ? { src: imageSrc, alt: firstImage?.alt ?? '' }
    : defaultBlogCover
  const cover = post.cover === 'auto' ? automaticCover : post.cover

  return { ...post, cover, html: body?.innerHTML ?? '' }
}

function PostAuthor({ author }: { author: BlogPost['author'] }) {
  const github = author.github.trim()
  if (!github) return <span>{author.name}</span>

  return (
    <a href={`https://github.com/${encodeURIComponent(github)}`} target="_blank" rel="noreferrer">
      {author.name}
    </a>
  )
}

function ThemeImage({
  src,
  darkSrc,
  alt,
  ...imageProps
}: {
  src: string
  darkSrc?: string
  alt: string
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>) {
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.dataset.theme === 'dark')
    window.addEventListener('kuayue-theme-change', syncTheme)
    return () => window.removeEventListener('kuayue-theme-change', syncTheme)
  }, [])

  return <img {...imageProps} src={isDark ? darkSrc ?? src : src} alt={alt} />
}

function BlogIndex() {
  return (
    <section className="section container" aria-labelledby="blogs-title">
      <h1 className="blogs-title" id="blogs-title">博客</h1>
      <ul className="blog-list">
        {blogPosts.map((entry) => {
          const post = formatPost(entry)

          return (
            <li className="blog-card" key={post.slug}>
              <a className="blog-card-link" href={`${blogsUrl}?post=${encodeURIComponent(post.slug)}`}>
                <ThemeImage
                  src={post.cover.src}
                  darkSrc={post.cover.darkSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <h2>{post.title}</h2>
              </a>
              <p className="blog-author"><PostAuthor author={post.author} /></p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function ArticleCover({ src, darkSrc, alt }: { src: string; darkSrc?: string; alt: string }) {
  const coverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cover = coverRef.current
    if (!cover) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame: number | null = null

    const update = () => {
      frame = null
      const { top, height } = cover.getBoundingClientRect()
      const progress = Math.min(Math.max(0.5 - top / height, 0), 1)
      cover.style.setProperty('--cover-progress', String(progress))
    }

    const onScroll = () => {
      if (frame === null && !reducedMotion.matches) {
        frame = requestAnimationFrame(update)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reducedMotion.addEventListener('change', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reducedMotion.removeEventListener('change', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="blog-cover-frame" ref={coverRef}>
      <ThemeImage className="blog-cover" src={src} darkSrc={darkSrc} alt={alt} />
    </div>
  )
}

function BlogArticle({ entry }: { entry: BlogPost }) {
  const post = formatPost(entry)

  return (
    <div className="blog-detail-page">
      <div className="section container blog-detail">
        <a className="blog-back" href={blogsUrl}>返回博客</a>
        <article className="blog-article" aria-labelledby="post-title">
          <ArticleCover {...post.cover} />
          <div className="blog-article-body">
            <header className="blog-article-header">
              <h1 className="blogs-title" id="post-title">{post.title}</h1>
              <p className="blog-author blog-article-meta">
                <PostAuthor author={post.author} />
                <time dateTime={post.createdAt}>{dateFormatter.format(new Date(post.createdAt))}</time>
              </p>
            </header>
            <div className="blog-markdown" dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>
      </div>
    </div>
  )
}

export function BlogPage({ post, slug }: { post?: BlogPost; slug: string | null }) {
  return (
    <SiteShell page="blogs">
      {post ? <BlogArticle entry={post} /> : slug === null ? <BlogIndex /> : (
        <section className="section container blog-detail" aria-labelledby="missing-post-title">
          <h1 className="blogs-title" id="missing-post-title">文章未找到</h1>
          <a className="blog-back" href={blogsUrl}>返回博客</a>
        </section>
      )}
    </SiteShell>
  )
}
