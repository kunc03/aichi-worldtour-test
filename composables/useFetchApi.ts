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

const useFetchApi = async (method: any, url: string, opts = {}): Promise<any> => {
  const config = useRuntimeConfig()

  const TOKEN = useCookie('TOKEN')
  const USER = useCookie('USER')
  const VALID_PASSWORD = useCookie('VALID_PASSWORD')
  const LOCALE = useCookie('LOCALE')
  return $fetch(url, {
    ...opts,
    method,
    baseURL: config.public.API_URL as string,
    async onRequest({ request, options }) {
      if (TOKEN.value && USER.value) {
        const headers = new Headers(options.headers)
        headers.set('Authorization', `Bearer ${TOKEN.value}`)
        options.headers = headers
      }

      options.query = { ...options?.params, lang: LOCALE.value }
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
