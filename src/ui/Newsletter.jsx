import { useEffect, useId, useRef, useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { Button } from './Button.jsx'
import { cx } from './cx.js'
import { useT } from './Language.jsx'
import { isEmail } from './newsletterRules.js'

/**
 * Newsletter sign-up: a title, an email field with its button inside, and what happens after sending.
 * It works on its own in any section, or inside the footer with `<Footer newsletter={{ … }} />`.
 *
 * It does not store or send anything by itself: `onSubmit` is where you call your own service.
 *
 * - onSubmit:    (email) => void | Promise. While the promise runs the button loads; if it fails, the form shows an
 *                error and keeps the email so the person can try again
 * - title, description: optional texts. Without `title`, `label` names the form
 * - label:       the field's name for screen readers ("Correo electrónico" by default)
 * - placeholder, buttonLabel
 * - note:        small print under the field, for example how to unsubscribe
 * - successText, errorText: replace the messages shown after sending
 * - align:       'split' (default: text on the left, field on the right) | 'stack' | 'center'
 */
export function Newsletter({
  onSubmit,
  title,
  description,
  label,
  placeholder,
  buttonLabel,
  note,
  successText,
  errorText,
  align = 'split',
  className,
  ...props
}) {
  const t = useT()
  const id = useId()
  const input = useRef(null)
  const done = useRef(null)
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | invalid | sending | failed | done
  const name = label ?? t('newsletter.label')
  const error = state === 'invalid' ? t('newsletter.invalid') : state === 'failed' ? (errorText ?? t('newsletter.failed')) : ''

  // The form goes away when it is done, and the focus with it: it moves to the message.
  useEffect(() => {
    if (state === 'done') done.current?.focus()
  }, [state])

  const send = async (event) => {
    event.preventDefault()
    if (state === 'sending') return
    if (!isEmail(email)) {
      setState('invalid')
      input.current?.focus()
      return
    }
    setState('sending')
    try {
      await onSubmit?.(email.trim())
      setState('done')
    } catch {
      setState('failed')
      input.current?.focus()
    }
  }

  return (
    <div className={cx('newsletter', className)} data-align={align} {...props}>
      {(title || description) && (
        <div className="newsletter-text">
          {title && <p id={`${id}-title`} className="newsletter-title">{title}</p>}
          {description && <p className="newsletter-description">{description}</p>}
        </div>
      )}
      {state === 'done' ? (
        <p ref={done} tabIndex={-1} role="status" className="newsletter-done">
          <span className="newsletter-check" aria-hidden="true"><Check size={16} /></span>
          <span>{successText ?? t('newsletter.done', email.trim())}</span>
        </p>
      ) : (
        <form
          noValidate
          onSubmit={send}
          className="newsletter-form"
          aria-labelledby={title ? `${id}-title` : undefined}
          aria-label={title ? undefined : name}
        >
          <div className="newsletter-box field arc-ring" data-invalid={error ? '' : undefined}>
            <Mail size={18} aria-hidden="true" className="newsletter-icon" />
            <input
              ref={input}
              className="newsletter-input"
              type="email"
              name="email"
              autoComplete="email"
              aria-label={name}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : note ? `${id}-note` : undefined}
              placeholder={placeholder ?? t('newsletter.placeholder')}
              value={email}
              readOnly={state === 'sending'}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setState('idle')
              }}
            />
            <Button type="submit" size="sm" shape="rect" loading={state === 'sending'} className="newsletter-button">
              {buttonLabel ?? t('newsletter.button')}
            </Button>
          </div>
          <p id={`${id}-error`} role="alert" className="newsletter-error">{error}</p>
          {note && !error && <p id={`${id}-note`} className="newsletter-note">{note}</p>}
        </form>
      )}
    </div>
  )
}
