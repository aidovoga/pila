import Image from 'next/image'
import Link from 'next/link'
import type {HomeData, PortableBlock, Story} from '@/lib/sanity'
import {ShareLinks} from '@/components/share-links'

const ARTICLE_TYPES: Record<string, string> = {
  update: 'Update',
  pressRelease: 'Press Release',
  quickRead: 'Quick Read',
}

function formatDate(value?: string) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-ZA', {day: '2-digit', month: 'long', year: 'numeric'}).format(new Date(value))
}

function articleHref(story: Story) {
  return `/news/${story.slug?.current || ''}`
}

function StoryImage({story, priority = false}: {story: Story; priority?: boolean}) {
  if (!story.image?.url) return <div className="story-image story-image-empty" aria-hidden="true" />
  return (
    <div className="story-image">
      <Image
        src={story.image.url}
        alt={story.image.alt || ''}
        fill
        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        priority={priority}
        unoptimized
      />
    </div>
  )
}

function StoryCard({story, size = 'regular'}: {story: Story; size?: 'regular' | 'small'}) {
  return (
    <Link className={`story-card story-card-${size}`} href={articleHref(story)}>
      <StoryImage story={story} />
      <div className="story-card-copy">
        <p className="eyebrow">{story.eyebrow || ARTICLE_TYPES[story.articleType || ''] || 'Story'}</p>
        <h3>{story.title}</h3>
        {size === 'small' && <p className="story-date">{formatDate(story.publishedAt)}</p>}
        {size === 'regular' && <p className="story-date">{formatDate(story.publishedAt)}</p>}
      </div>
    </Link>
  )
}

export function SiteHeader({settings}: {settings?: HomeData['settings']}) {
  const links = settings?.navigation?.filter((item) => item.label && item.url) || []
  return (
    <header className="site-header">
      <div className="global-bar">
        <Link className="brand-mark" href="/" aria-label="Blueprint home">B</Link>
        <nav aria-label="Main navigation" className="global-links">
          {links.length ? links.slice(0, 5).map((item) => <Link key={item._key || item.url} href={item.url!}>{item.label}</Link>) : <span>Ideas · People · Possibility</span>}
        </nav>
        <span className="global-search-mark" aria-hidden="true">⌕</span>
      </div>
      <div className="section-bar">
        <Link className="section-name" href="/">{settings?.siteName || 'Blueprint'} <span>Journal</span></Link>
        <nav className="section-links" aria-label="Journal navigation">
          <Link href="/#latest">Latest News</Link>
          <Link href="/#stories">Stories</Link>
          <Link href="/#archive">Archive</Link>
        </nav>
        <span className="search-pill">⌕ <span>Search Journal</span></span>
      </div>
    </header>
  )
}

export function SiteFooter({settings}: {settings?: HomeData['settings']}) {
  return (
    <footer className="site-footer">
      <div className="footer-promo">
        <p className="footer-wordmark">B <span>{settings?.siteName || 'Blueprint'} Journal</span></p>
        <p>{settings?.tagline || 'The latest news and stories from Blueprint.'}</p>
        <Link className="soft-button" href="/#latest">Read more</Link>
      </div>
      <div className="footer-links">
        <div><strong>Explore</strong><Link href="/#latest">Latest News</Link><Link href="/#stories">Stories</Link><Link href="/#archive">Archive</Link></div>
        <div><strong>About</strong><Link href="/about">About Blueprint</Link><Link href="/contact">Contact</Link></div>
        <div><strong>For Business</strong><Link href="/partnerships">Partnerships</Link><Link href="/press">Press</Link></div>
        <div><strong>More</strong><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link></div>
      </div>
      {settings?.pressEmail && <p className="footer-contact">Press contact: <a href={`mailto:${settings.pressEmail}`}>{settings.pressEmail}</a></p>}
      <div className="footer-bottom"><span>{settings?.footerText || `Copyright © ${new Date().getFullYear()} Blueprint. All rights reserved.`}</span><span>South Africa</span></div>
    </footer>
  )
}

export function HomePageView({data}: {data: HomeData}) {
  const news = data.articles.filter((item) => !item.homeSection || item.homeSection === 'news')
  const stories = data.articles.filter((item) => item.homeSection === 'stories')
  const more = data.articles.filter((item) => item.homeSection === 'more')
  const lead = news[0]
  const secondary = news.slice(1, 3)
  const small = news.slice(3, 6)

  return (
    <>
      <SiteHeader settings={data.settings} />
      <main>
        <section className="latest-section page-width" id="latest">
          <div className="section-heading"><h1>Latest News</h1><p>News and updates from Blueprint</p></div>
          {lead ? <div className="news-grid">
            <Link className="lead-card" href={articleHref(lead)}>
              <StoryImage story={lead} priority />
              <div className="lead-copy"><div><p className="eyebrow">{lead.eyebrow || ARTICLE_TYPES[lead.articleType || ''] || 'Update'}</p><h2>{lead.title}</h2></div><p className="story-date">{formatDate(lead.publishedAt)}</p></div>
            </Link>
            {secondary.map((story) => <StoryCard key={story._id} story={story} />)}
            {small.map((story) => <StoryCard key={story._id} story={story} size="small" />)}
          </div> : <EmptyStories />}
        </section>

        {stories.length > 0 && <section className="stories-section page-width" id="stories">
          <div className="stories-heading"><p className="stories-wordmark">B <span>Stories</span></p><h2>{data.settings?.storiesTitle || 'The people and ideas moving us forward.'}</h2><p>{data.settings?.storiesDescription || 'Meet the creators, builders, and innovators shaping what comes next.'}</p></div>
          <div className="feature-story-grid">
            <Link className="feature-story" href={articleHref(stories[0])}>
              <StoryImage story={stories[0]} />
              <div className="feature-story-copy"><p className="eyebrow">{stories[0].eyebrow || 'People'}</p><h3>{stories[0].title}</h3><p>{formatDate(stories[0].publishedAt)}</p></div>
            </Link>
            <div className="feature-story-list">{stories.slice(1, 4).map((story) => <StoryCard key={story._id} story={story} size="small" />)}</div>
          </div>
          <Link className="soft-button centered-button" href="/#archive">View all stories</Link>
        </section>}

        <section className="archive-section" id="archive"><div className="page-width">
          <h2>More from {data.settings?.siteName || 'Blueprint'}</h2>
          {more.length ? <div className="archive-grid">{more.slice(0, 8).map((story) => <ArchiveStory key={story._id} story={story} />)}</div> : news.length > 6 ? <div className="archive-grid">{news.slice(6, 14).map((story) => <ArchiveStory key={story._id} story={story} />)}</div> : <p className="archive-empty">Published releases and updates will appear here.</p>}
          </div></section>
      </main>
      <SiteFooter settings={data.settings} />
    </>
  )
}

function EmptyStories() {
  return <div className="empty-stories"><span className="empty-mark">B</span><h2>Your newsroom is ready for its first story.</h2><p>Publish an Article in Sanity Studio and it will appear here.</p>{process.env.NODE_ENV === 'development' && <a href="http://localhost:3333/studio/structure">Open the local Studio</a>}</div>
}

function ArchiveStory({story}: {story: Story}) {
  return <Link className="archive-story" href={articleHref(story)}><StoryImage story={story} /><div><p className="eyebrow">{story.eyebrow || ARTICLE_TYPES[story.articleType || ''] || 'Update'}</p><h3>{story.title}</h3><p className="story-date">{formatDate(story.publishedAt)}</p></div></Link>
}

function renderSpan(span: NonNullable<PortableBlock['children']>[number], marks: PortableBlock['markDefs'], key: string) {
  let child: React.ReactNode = span.text || ''
  for (const mark of [...(span.marks || [])].reverse()) {
    if (mark === 'strong') child = <strong key={`${key}-strong`}>{child}</strong>
    else if (mark === 'em') child = <em key={`${key}-em`}>{child}</em>
    else {
      const link = marks?.find((item) => item._key === mark && item._type === 'link')
      if (link?.href) child = <a key={`${key}-link`} href={link.href} target={link.openInNewTab ? '_blank' : undefined} rel={link.openInNewTab ? 'noreferrer' : undefined}>{child}</a>
    }
  }
  return <span key={span._key || key}>{child}</span>
}

function renderTextBlock(block: PortableBlock, key: string) {
  const text = block.children?.map((span, index) => renderSpan(span, block.markDefs, `${key}-${span._key || index}`)) || []
  if (block.style === 'h2') return <h2 key={key}>{text}</h2>
  if (block.style === 'h3') return <h3 key={key}>{text}</h3>
  if (block.style === 'blockquote') return <blockquote key={key}>{text}</blockquote>
  return <p key={key}>{text}</p>
}

export function PortableBody({body}: {body?: PortableBlock[]}) {
  if (!body?.length) return null
  const output: React.ReactNode[] = []
  let index = 0
  while (index < body.length) {
    const block = body[index]
    const key = block._key || `block-${index}`
    if (block.listItem) {
      const kind = block.listItem
      const items: React.ReactNode[] = []
      while (index < body.length && body[index].listItem === kind) {
        const item = body[index]
        items.push(<li key={item._key || `item-${index}`}>{item.children?.map((span, spanIndex) => renderSpan(span, item.markDefs, `${index}-${span._key || spanIndex}`))}</li>)
        index += 1
      }
      output.push(kind === 'number' ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>)
      continue
    }
    if (block._type === 'image') {
      output.push(<figure key={key} className="body-figure">{block.url && <Image src={block.url} alt={block.alt || ''} width={1200} height={750} unoptimized sizes="(max-width: 800px) 100vw, 800px" />} {block.caption && <figcaption>{block.caption}</figcaption>}</figure>)
    } else if (block._type === 'block') output.push(renderTextBlock(block, key))
    index += 1
  }
  return <div className="portable-body">{output}</div>
}

export function ArticlePageView({story, related = [], settings}: {story: Story; related?: Story[]; settings?: HomeData['settings']}) {
  return <><SiteHeader settings={settings} /><main className="article-page">
    <header className="article-header"><p className="eyebrow">{story.eyebrow || ARTICLE_TYPES[story.articleType || ''] || story.category || 'News'}</p><p className="story-date">{formatDate(story.publishedAt)}</p><h1>{story.title}</h1><ShareLinks /><p className="article-byline">{story.author?.name}{story.author?.role ? ` · ${story.author.role}` : ''}</p></header>
    {story.image?.url && <figure className="hero-figure"><Image src={story.image.url} alt={story.image.alt || ''} width={story.image.width || 1600} height={story.image.height || 900} priority unoptimized sizes="(max-width: 1200px) 100vw, 1200px" />{story.image.caption && <figcaption>{story.image.caption}</figcaption>}</figure>}
    {story.excerpt && <p className="article-deck">{story.excerpt}</p>}
    <PortableBody body={story.body} />
    <div className="article-end"><h2>Share article</h2><ShareLinks /></div>
    {related.length > 0 && <section className="related-section"><h2>More from {settings?.siteName || 'Blueprint'}</h2><div className="related-list">{related.map((item) => <ArchiveStory key={item._id} story={item} />)}</div></section>}
  </main><SiteFooter settings={settings} /></>
}

export function MissingContent({title, message}: {title: string; message: string}) {
  return <><SiteHeader /><main className="missing-content"><p className="eyebrow">{title}</p><h1>{message}</h1><Link className="soft-button" href="/">Back to the newsroom</Link></main><SiteFooter /></>
}
