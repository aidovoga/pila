import {Suspense} from 'react'
import {notFound} from 'next/navigation'
import {ArticlePageView, MissingContent} from '@/components/newsroom'
import {getArticle} from '@/lib/sanity'

async function ArticleContent({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  let result
  try {
    result = await getArticle(slug)
  } catch {
    return <MissingContent title="Connection issue" message="This story could not be loaded from Sanity." />
  }
  if (!result.article) notFound()
  return <ArticlePageView story={result.article} related={result.related} settings={result.settings} />
}

export default function ArticlePage({params}: {params: Promise<{slug: string}>}) {
  return <Suspense fallback={<main className="loading-state"><p className="eyebrow">Blueprint Journal</p><h1>Loading story…</h1></main>}><ArticleContent params={params} /></Suspense>
}
