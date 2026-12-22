import nightlyChangelog from './blog-posts/kuayue-2-0-0-nightly-changelog.md?raw'
import welcome from './blog-posts/welcome.md?raw'

type BlogCover = {
  src: string
  darkSrc?: string
  alt: string
}

export type BlogPost = {
  slug: string
  title: string
  author: {
    name: string
    github: string
  }
  createdAt: string // YYYY-MM-DD
  cover: BlogCover | 'auto'
  markdown: string
}

export const defaultBlogCover: BlogCover = {
  src: `${import.meta.env.BASE_URL}images/scene-mainline-1920.webp`,
  alt: '跨越模组中的铁路干线',
}

// Import each .md file with ?raw. Use cover: 'auto' to use the first image or the default.
export const blogPosts: readonly BlogPost[] = [
  {
    slug: 'kuayue-2-0-0-nightly-changelog',
    title: '《跨越》Ver2.0.0 Nightly版本更新日志',
    author: { name: 'AAA铁道部哈基鼠鼠摄影工作室', github: '' },
    createdAt: '2026-12-22',
    cover: {
      src: `${import.meta.env.BASE_URL}images/blogs/kuayue-2-0-0-nightly-changelog/header.jpg`,
      alt: '夕阳下经过城市铁路道口的蓝色机车',
    },
    markdown: nightlyChangelog,
  },
  {
    slug: 'welcome',
    title: '跨越官网博客上线',
    author: { name: 'KuaYue 团队', github: 'KuaYueTeam' },
    createdAt: '2026-12-22',
    cover: {
      src: `${import.meta.env.BASE_URL}images/blog-header-light.webp`,
      darkSrc: `${import.meta.env.BASE_URL}images/blog-header-dark.webp`,
      alt: '浅绿色背景上的跨越 KuaYue 字样',
    },
    markdown: welcome,
  },
]
