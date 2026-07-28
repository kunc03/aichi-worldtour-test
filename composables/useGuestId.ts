export const useGuestId = () => {
  const getCookieVal = (): string | null => {
    try {
      const cookie = useCookie<string | null>('GUEST_ID', {
        maxAge: 60 * 60 * 24 * 365 * 10,
      })
      return cookie.value || null
    } catch {
      return null
    }
  }

  const setCookieVal = (id: string) => {
    try {
      const cookie = useCookie<string | null>('GUEST_ID', {
        maxAge: 60 * 60 * 24 * 365 * 10,
      })
      cookie.value = id
    } catch {}
  }

  const getGuestId = (): string | null => {
    if (process.client) {
      try {
        const localId = localStorage.getItem('GUEST_ID')
        if (localId) return localId
        const cookieId = getCookieVal()
        if (cookieId) {
          localStorage.setItem('GUEST_ID', cookieId)
          return cookieId
        }
      } catch (err) {
        console.warn('localStorage error:', err)
      }
    }
    return getCookieVal()
  }

  const setGuestId = (id: string) => {
    if (!id) return
    setCookieVal(id)
    if (process.client) {
      try {
        localStorage.setItem('GUEST_ID', id)
      } catch (err) {
        console.warn('localStorage error:', err)
      }
    }
  }

  const fetchOrCreateGuestId = async (): Promise<string | null> => {
    let currentId = getGuestId()
    if (currentId) return currentId

    try {
      const response = await useFetchApi('POST', 'gacha/guest-id')
      const guestIdFromApi = response?.data?.guest_id
      if (guestIdFromApi) {
        currentId = guestIdFromApi
        setGuestId(guestIdFromApi)
      }
    } catch (err) {
      console.error('Failed to generate guest_id:', err)
    }

    return currentId
  }

  return {
    getGuestId,
    setGuestId,
    fetchOrCreateGuestId,
  }
}

export default useGuestId
