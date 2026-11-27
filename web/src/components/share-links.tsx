'use client'

export function ShareLinks() {
  function openShare(service: 'facebook' | 'x') {
    const url = encodeURIComponent(window.location.href)
    const target = service === 'facebook' ? `https://www.facebook.com/sharer/sharer.php?u=${url}` : `https://twitter.com/intent/tweet?url=${url}`
    window.open(target, '_blank', 'noopener,noreferrer,width=640,height=540')
  }

  return <div className="share-links" aria-label="Share article">
    <button type="button" onClick={() => openShare('facebook')} aria-label="Share on Facebook">f</button>
    <button type="button" onClick={() => openShare('x')} aria-label="Share on X">𝕏</button>
    <a href="mailto:?subject=Read%20this%20story" aria-label="Email">✉</a>
    <button type="button" onClick={() => { if (typeof navigator !== 'undefined') void navigator.clipboard?.writeText(window.location.href) }} aria-label="Copy article link">↗</button>
  </div>
}
