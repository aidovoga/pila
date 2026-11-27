const PROJECT_ID = process.env.SANITY_PROJECT_ID || '0gnz51zo'
const DATASET = process.env.SANITY_DATASET || 'production'
const API_VERSION = '2025-02-19'

export type Story = {
  _id: string
  title: string
  slug?: {current?: string}
  eyebrow?: string
  articleType?: string
  homeSection?: string
  publishedAt?: string
  excerpt?: string
  description?: string
  image?: {url?: string; alt?: string; caption?: string; width?: number; height?: number}
  category?: string
  author?: {name?: string; role?: string}
  body?: PortableBlock[]
}

export type PortableSpan = {text?: string; marks?: string[]; _key?: string}
export type PortableBlock = {
  _key?: string
  _type?: string
  style?: string
  listItem?: string
  children?: PortableSpan[]
  markDefs?: Array<{_key?: string; _type?: string; href?: string; openInNewTab?: boolean}>
  url?: string
  alt?: string
  caption?: string
}

export type HomeData = {
  articles: Story[]
  settings?: {
    siteName?: string
    tagline?: string
    navigation?: Array<{_key?: string; label?: string; url?: string}>
    storiesTitle?: string
    storiesDescription?: string
    footerText?: string
    pressEmail?: string
  }
}

export const HOME_QUERY = `{
  "articles": *[_type == "article" && defined(publishedAt) && publishedAt <= now()] | order(featured desc, publishedAt desc)[0...18]{
    _id, title, slug, eyebrow, articleType, homeSection, publishedAt, excerpt,
    "image": mainImage{"url": asset->url, alt, caption, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
    "category": category->title,
    "author": author->{name, role}
  },
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{siteName, tagline, navigation, storiesTitle, storiesDescription, footerText, pressEmail}
}`

export const ARTICLE_QUERY = `{
  "article": *[_type == "article" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0]{
    _id, title, slug, eyebrow, articleType, publishedAt, excerpt,
    "image": mainImage{"url": asset->url, alt, caption, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
    "category": category->title,
    "author": author->{name, role},
    "body": body[]{..., _type == "image" => {"url": asset->url, alt, caption}}
  },
  "related": *[_type == "article" && slug.current != $slug && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc)[0...3]{
    _id, title, slug, eyebrow, articleType, publishedAt, excerpt,
    "image": mainImage{"url": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height}
  },
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{siteName, tagline, navigation, storiesTitle, storiesDescription, footerText, pressEmail}
}`

export const GUIDE_QUERY = `*[_type == "guide" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0]{
  _id, title, slug, excerpt, publishedAt,
  "image": mainImage{"url": asset->url, alt, caption, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
  "author": author->{name, role},
  "body": body[]{..., _type == "image" => {"url": asset->url, alt, caption}}
}`

export const PAGE_QUERY = `*[_type == "standardPage" && slug.current == $slug][0]{
  _id, title, slug, description,
  "image": mainImage{"url": asset->url, alt, caption, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
  "body": body[]{..., _type == "image" => {"url": asset->url, alt, caption}}
}`

async function sanityQuery<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}`)
  url.searchParams.set('query', query)
  url.searchParams.set('perspective', 'published')
  for (const [key, value] of Object.entries(params)) url.searchParams.set(`$${key}`, JSON.stringify(value))

  const token = process.env.SANITY_API_READ_TOKEN
  const response = await fetch(url, {
    cache: 'no-store',
    headers: token ? {Authorization: `Bearer ${token}`} : undefined,
  })
  if (!response.ok) throw new Error(`Sanity query failed (${response.status})`)
  const payload = (await response.json()) as {result: T}
  return payload.result
}

export async function getHomeData() {
  return sanityQuery<HomeData>(HOME_QUERY)
}

export async function getArticle(slug: string) {
  return sanityQuery<{article: Story | null; related: Story[]; settings?: HomeData['settings']}>(ARTICLE_QUERY, {slug})
}

export async function getGuide(slug: string) {
  return sanityQuery<Story | null>(GUIDE_QUERY, {slug})
}

export async function getStandardPage(slug: string) {
  return sanityQuery<Story | null>(PAGE_QUERY, {slug})
}
