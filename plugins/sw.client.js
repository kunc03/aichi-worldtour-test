export default defineNuxtPlugin(() => {
  if (import.meta.client && 'serviceWorker' in navigator) {
    // Register SW as early as possible or on load
    const registerSW = () => {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration) {
          registration.update()
        } else {
          navigator.serviceWorker.register('/sw.js').then(
            (reg) => {
              console.log('ServiceWorker registered with scope:', reg.scope)
            },
            (err) => {
              console.error('ServiceWorker registration failed:', err)
            }
          )
        }
      })
    }

    if (document.readyState === 'complete') {
      registerSW()
    } else {
      window.addEventListener('load', registerSW, { once: true })
    }
  }
})
