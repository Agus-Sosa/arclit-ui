import { Component, Suspense } from 'react'
import { Button, Spinner } from '../ui.jsx'
import { useSiteLanguage } from './SiteLanguage.jsx'
import './pageBoundary.css'

const room = (full) => `grid place-items-center ${full ? 'min-h-dvh' : 'min-h-[60vh]'}`

function Failed({ full }) {
  const { c } = useSiteLanguage()
  return (
    <div role="alert" className={`${room(full)} text-center`}>
      <div className="grid max-w-sm justify-items-center gap-3 px-6">
        <p className="font-display text-xl font-bold tracking-tight text-fg">{c.pageFailed.title}</p>
        <p className="text-[15px] text-muted">{c.pageFailed.text}</p>
        {/* A full reload: after a new version of the site, the old files are gone. */}
        <Button className="mt-3" onClick={() => window.location.reload()}>
          {c.pageFailed.action}
        </Button>
      </div>
    </div>
  )
}

class Catch extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <Failed full={this.props.full} /> : this.props.children
  }
}

/**
 * What is seen while a page is downloaded (the Arclit ring, only if it takes a moment) and if it can't be.
 * Give it a `key` that changes with the page. `full`: takes the whole screen.
 */
export default function PageBoundary({ full = false, children }) {
  return (
    <Catch full={full}>
      <Suspense
        fallback={
          <div className={`page-loading ${room(full)}`}>
            <Spinner size="xl" />
          </div>
        }
      >
        {children}
      </Suspense>
    </Catch>
  )
}
