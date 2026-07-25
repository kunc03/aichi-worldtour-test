import { computed } from 'vue'

export function useAppSeo(settingsParam?: any, urlParam?: string) {
  const settingsState = useState<any>('settings')
  const requestURL = useRequestURL()
  const url = urlParam || requestURL.origin

  const title = computed(
    () => settingsState.value?.global?.ogp?.title || process.env.META_TITLE
  )
  const description = computed(
    () =>
      stripHtml(settingsState.value?.global?.ogp?.description) ||
      process.env.META_DESCRIPTION
  )
  const image = computed(
    () => settingsState.value?.global?.ogp?.image || process.env.META_IMAGE
  )
  const favicon = computed(
    () =>
      settingsState.value?.global?.ogp?.favicon ||
      (import.meta.client ? localStorage.getItem('cached_favicon') : null) ||
      '/favicon.ico'
  )

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogUrl: url || process.env.META_URL,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })

  useHead({
    link: computed(() => {
      const fav = favicon.value
      return [{ rel: 'icon', href: fav }]
    }),
  })
}

function stripHtml(html = '') {
  return html?.replace(/<\/?[^>]+(>|$)/g, '').trim()
}
