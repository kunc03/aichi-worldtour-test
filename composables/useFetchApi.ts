const clearAuthSessionOnly = (TOKEN: any, USER: any) => {
  if (process.client) {
    localStorage.removeItem('USER_ID')
    sessionStorage.removeItem('IS_ALREADY_SPIN')
    sessionStorage.removeItem('SPIN_TYPE')
    sessionStorage.removeItem('READY_SPIN_AFTER_DATE')
    sessionStorage.removeItem('IS_QUOTA_AVAILABLE')
    sessionStorage.removeItem('LOCATION_SLUG')
    sessionStorage.removeItem('EMAIL')
    sessionStorage.removeItem('PASSWORD')
  }
  TOKEN.value = null
  USER.value = null
}

const useFetchApi = async (method: any, url: string, opts: any = {}): Promise<any> => {
  const config = useRuntimeConfig()

  const TOKEN = useCookie('TOKEN')
  const USER = useCookie('USER')
  const VALID_PASSWORD = useCookie('VALID_PASSWORD')
  const LOCALE = useCookie('LOCALE')

  let guestIdVal: string | null = null
  try {
    const GUEST_COOKIE = useCookie<string | null>('GUEST_ID')
    if (process.client) {
      guestIdVal = localStorage.getItem('GUEST_ID') || GUEST_COOKIE.value || null
      if (!localStorage.getItem('GUEST_ID') && GUEST_COOKIE.value) {
        localStorage.setItem('GUEST_ID', GUEST_COOKIE.value)
      }
    } else {
      guestIdVal = GUEST_COOKIE.value || null
    }
  } catch (e) {
    // Ignore context error
  }

  const cleanUrl = String(url || '').replace(/^\//, '')

  return $fetch(url, {
    ...opts,
    method,
    baseURL: config.public.API_URL as string,
    async onRequest({ request, options }) {
      const headers = new Headers(options.headers)
      if (TOKEN.value && USER.value) {
        headers.set('Authorization', `Bearer ${TOKEN.value}`)
      }

      if (guestIdVal) {
        headers.set('X-Guest-ID', guestIdVal)

        if (cleanUrl !== 'gacha/guest-id') {
          if (String(method).toUpperCase() === 'GET') {
            options.query = { guest_id: guestIdVal, ...options?.params, ...options?.query, lang: LOCALE.value }
          } else if (['POST', 'PUT', 'PATCH'].includes(String(method).toUpperCase())) {
            if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
              options.body = { guest_id: guestIdVal, ...(options.body as object) }
            }
          }
        }
      }

      options.headers = headers
      options.query = { ...options?.query, ...options?.params, lang: LOCALE.value }
    },
    onRequestError({ request, options, error }) {
      return Promise.reject(error)
    },
    async onResponse({ request, response, options }): Promise<any> {
      return response
    },
    async onResponseError({ request, response, options }) {
      const cleanUrl = String(url || '').replace(/^\//, '')
      if (
        response?.status === 401 &&
        !cleanUrl.startsWith('login') &&
        cleanUrl !== 'gacha/spin'
      ) {
        clearAuthSessionOnly(TOKEN, USER)
        await navigateTo('/')
      }

      if (response?.status === 401 && cleanUrl === 'gacha/spin') {
        clearAuthSessionOnly(TOKEN, USER)
        return Promise.reject('refetch')
      }

      return Promise.reject(response)
    },
  })
}

export default useFetchApi
