import {Suspense} from 'react'
import {notFound} from 'next/navigation'
import {ArticlePageView, MissingContent} from '@/components/newsroom'
import {getGuide} from '@/lib/sanity'

async function GuideContent({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  let guide
  let connectionFailed = false
  try {
    guide = await getGuide(slug)
  } catch {
    connectionFailed = true
  }
  if (connectionFailed) return <MissingContent title="Connection issue" message="This guide could not be loaded from Sanity." />
  if (!guide) notFound()
  return <ArticlePageView story={{...guide, eyebrow: guide.eyebrow || 'Guide'}} />
}

export default function GuidePage({params}: {params: Promise<{slug: string}>}) {
  return <Suspense fallback={<main className="loading-state"><p className="eyebrow">Blueprint Journal</p><h1>Loading guide…</h1></main>}><GuideContent params={params} /></Suspense>
}
