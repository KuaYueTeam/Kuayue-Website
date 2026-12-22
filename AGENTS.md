# Blog Writing Guide

Use these instructions when adding or editing a KuaYue website blog post.

## Sources

- Register post metadata and Markdown imports in `src/blog-posts.ts`.
- Store each post body in `src/blog-posts/<slug>.md` and import it with the Vite `?raw` suffix.
- Store post images in `public/images/blogs/<slug>/`. Reference public image paths with `import.meta.env.BASE_URL` in post metadata and with root-relative paths in Markdown.
- Apply the KuaYue logo to original blog attachments with `uv run scripts/watermark-blog-image.py <original> <output>`. The script uses 15% of the image’s long edge for the visible logo width and a 2% margin at the bottom right.
- Posts are authored in the repository. Do not add a CMS, remote content source, or runtime publishing workflow.

## Required Metadata

Each registered post must have a unique URL-safe `slug`, a `title`, an `author` with a display `name` and a `github` field, a `createdAt` date in `YYYY-MM-DD` format, a `cover`, and its Markdown source. Set `github` to an empty string to display the author as plain text.

Use an explicitly configured cover when a post has its own artwork. Give it meaningful alt text. A `darkSrc` may be set beside `src` when a dark-theme image is available. The list card and article cover follow the selected site theme automatically.

Set `cover` to `'auto'` when the post should use its first Markdown image. Posts without a Markdown image use `defaultBlogCover` from `src/blog-posts.ts`.

```ts
{
  slug: 'railway-showcase',
  title: 'A title supplied by the author',
  author: { name: 'KuaYue Team', github: 'KuaYueTeam' },
  createdAt: '2026-12-22',
  cover: {
    src: `${import.meta.env.BASE_URL}images/blogs/railway-showcase/cover-light.webp`,
    darkSrc: `${import.meta.env.BASE_URL}images/blogs/railway-showcase/cover-dark.webp`,
    alt: 'A concise description of the railway scene',
  },
  markdown: railwayShowcase,
}
```

Use the publication date provided for the post. Do not infer an author, date, project detail, or quotation when the source material does not establish it. Keep the title in metadata and begin the Markdown body with the article text or its first section heading.

## Markdown

- Use standard Markdown and GitHub-flavored Markdown for headings, links, lists, tables, and fenced code blocks.
- Write image alt text that describes the image. Check that local image paths resolve from the deployed site root.
- Prefer Markdown links and images over raw HTML. `marked` renders the source and DOMPurify sanitizes the resulting HTML before it is displayed.
- Keep the article readable on narrow screens. Review long code blocks, tables, captions, and link labels for horizontal overflow.
- Keep post content in the Markdown file. Add presentation rules to `src/blogs.css` only when the content requires a reusable style.

## Verification

After changing a post, run `npm run build` and `npm run lint`. Open the post from `/blogs/` and its direct `?post=<slug>` URL. Check the cover and author link, and review the article in both site themes and at a mobile viewport.
