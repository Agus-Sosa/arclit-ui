import { use } from 'react'
import { loadDictionary } from './docs/i18n.js'

/**
 * A page that is downloaded when it is needed. Like React.lazy, with one difference: if the file is already here, the
 * page is drawn at once, without going through the loading ring.
 * - load: () => import('./Page.jsx')
 * - dictionary: whether the page needs the English texts of the docs (they are downloaded together with it)
 */
export function lazyPage(load, { dictionary = true } = {}) {
  let Page = null
  let pending = null
  let failed = false

  const start = () => {
    failed = false
    pending = Promise.all([load(), dictionary && loadDictionary()]).then(([module]) => {
      Page = module.default
    })
    pending.catch(() => {
      failed = true
    })
    return pending
  }

  function LazyPage(props) {
    // A failed download is not retried while drawing: it would ask for the file forever.
    if (!Page) use(pending ?? start())
    return <Page {...props} />
  }
  LazyPage.preload = () => (pending && !failed ? pending : start())
  return LazyPage
}
