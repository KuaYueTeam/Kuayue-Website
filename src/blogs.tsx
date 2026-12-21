import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BlogPage } from './BlogPage'
import { blogPosts } from './blog-posts'

const slug = new URLSearchParams(window.location.search).get('post')
const post = blogPosts.find((entry) => entry.slug === slug)

if (slug !== null) {
  document.title = `${post?.title ?? '文章未找到'} · KuaYue 跨越`
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BlogPage post={post} slug={slug} />
  </StrictMode>,
)
