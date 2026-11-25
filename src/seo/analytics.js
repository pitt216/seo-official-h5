const measurementId = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim()

function gtag() {
  window.dataLayer.push(arguments)
}

function trackAnalyticsClicks() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-analytics]')
    if (!target || !window.gtag) return
    window.gtag('event', target.getAttribute('data-analytics'), {
      event_category: 'engagement',
      event_label: target.getAttribute('href') || target.textContent.trim(),
    })
  })
}

export function installAnalytics(router) {
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId) || typeof document === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.gtag = gtag
  window.gtag('js', new Date())
  window.gtag('config', measurementId, { send_page_view: false, anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.append(script)

  const sendPageView = (path) => {
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: path,
    })
  }
  sendPageView(router.currentRoute.value.fullPath)
  router.afterEach((to, from) => {
    if (to.fullPath !== from.fullPath) sendPageView(to.fullPath)
  })
  trackAnalyticsClicks()
}
