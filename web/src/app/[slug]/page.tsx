import {Suspense} from 'react'
import {notFound} from 'next/navigation'
import Image from 'next/image'
import {MissingContent, PortableBody, SiteFooter, SiteHeader} from '@/components/newsroom'
import {getStandardPage} from '@/lib/sanity'

async function StandardPageContent({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  let page
  let connectionFailed = false
  try {
    page = await getStandardPage(slug)
  } catch {
    connectionFailed = true
  }
  if (connectionFailed) return <MissingContent title="Connection issue" message="This page could not be loaded from Sanity." />
  if (!page) notFound()
  return <><SiteHeader /><main className="standard-page"><p className="eyebrow">Blueprint</p><h1>{page.title}</h1>{page.description && <p className="article-deck">{page.description}</p>}{page.image?.url && <figure className="hero-figure"><Image src={page.image.url} alt={page.image.alt || ''} width={page.image.width || 1600} height={page.image.height || 900} unoptimized />{page.image.caption && <figcaption>{page.image.caption}</figcaption>}</figure>}<PortableBody body={page.body} /></main><SiteFooter /></>
}

export default function Page({params}: {params: Promise<{slug: string}>}) {
  return <Suspense fallback={<main className="loading-state"><p className="eyebrow">Blueprint</p><h1>Loading page…</h1></main>}><StandardPageContent params={params} /></Suspense>
}
