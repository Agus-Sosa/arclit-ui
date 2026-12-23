import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { setDocsLocale } from './pages/docs/i18n.js'
import { preload } from './pages/routes.js'
import { initialLocale } from './pages/SiteLanguage.jsx'

// The loading screen of index.html fades out once the page is painted under it, and then leaves the document.
function Ready({ children }) {
  useEffect(() => {
    const boot = document.querySelector('.boot')
    if (!boot) return
    requestAnimationFrame(() => {
      boot.dataset.done = ''
      boot.removeAttribute('role')
      setTimeout(() => boot.remove(), 400)
    })
  }, [])
  return children
}

// Pointing at a link, touching it or reaching it with the keyboard already downloads its page: by the click it is here.
const onIntent = (event) => {
  const link = event.target.closest?.('a[href^="#/"]')
  if (link) preload(link.getAttribute('href').slice(1)).catch(() => {}) // if it fails, the page itself says so
}
for (const type of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(type, onIntent, { passive: true })

const start = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <HashRouter>
        <Ready>
          <App />
        </Ready>
      </HashRouter>
    </StrictMode>,
  )

// The loading screen stays until the first page is here, so it goes from the ring straight to the page.
setDocsLocale(initialLocale())
preload(window.location.hash.slice(1)).then(start, start)
