import {Suspense} from 'react'
import {HomePageView, MissingContent} from '@/components/newsroom'
import {getHomeData} from '@/lib/sanity'

async function HomeContent() {
  let data
  try {
    data = await getHomeData()
  } catch {
    return <MissingContent title="Connection issue" message="The newsroom could not reach Sanity. Check the project settings and try again." />
  }
  return <HomePageView data={data} />
}

function HomeFallback() {
  return <main className="loading-state"><p className="eyebrow">Blueprint Journal</p><h1>Bringing the latest stories together.</h1></main>
}

export default function Home() {
  return <Suspense fallback={<HomeFallback />}><HomeContent /></Suspense>
}
