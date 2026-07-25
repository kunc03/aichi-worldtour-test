export const fetchAndCacheImage = async (url: string) => {
  const CACHE_NAME = `gacharary-v2 - ${globalThis.location.origin}`

  try {
    const cache = await caches.open(CACHE_NAME)
    const cachedResponse = await cache.match(url)

    if (cachedResponse) return cachedResponse.url

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    await cache.put(url, response.clone())
    return response.url
  } catch (error) {
    console.error('Error fetching or caching image:', error)
    return null
  }
}

export const cacheFavicon = async (faviconUrl: string) => {
  if (!faviconUrl || typeof window === 'undefined') return
  const CACHE_NAME = `gacharary-v2 - ${window.location.origin}`

  try {
    localStorage.setItem('cached_favicon', faviconUrl)
    const cache = await caches.open(CACHE_NAME)
    let response = await cache.match(faviconUrl)

    if (!response) {
      try {
        response = await fetch(faviconUrl)
      } catch {
        response = await fetch(faviconUrl, { mode: 'no-cors' })
      }
      if (response && (response.ok || response.type === 'opaque')) {
        await cache.put(faviconUrl, response.clone())
      }
    }

    if (response && (response.ok || response.type === 'opaque')) {
      await cache.put('/favicon.ico', response.clone())
    }
  } catch (error) {
    console.error('Error caching dynamic favicon:', error)
  }
}
