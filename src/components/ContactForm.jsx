import emailjs, { EmailJSResponseStatus } from '@emailjs/browser'
import { useEffect, useRef, useState } from 'react'

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim(),
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim(),
}

const isEmailJsConfigured = Object.values(emailJsConfig).every(
  (value) =>
    Boolean(value) &&
    !/^your_(?:service_id|template_id|public_key)$/i.test(value),
)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const submissionCooldownSeconds = 15
const submissionCooldownMs = submissionCooldownSeconds * 1000
let lastSubmissionAt = 0

function logContactDebug(message, details = {}) {
  if (import.meta.env.DEV) {
    console.debug(`[ContactForm] ${message}`, details)
  }
}

function ContactForm({ email }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cooldownRemaining, setCooldownRemaining] = useState(() =>
    Math.max(
      0,
      Math.ceil(
        (submissionCooldownMs - (Date.now() - lastSubmissionAt)) / 1000,
      ),
    ),
  )
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const submissionInProgress = useRef(false)

  useEffect(() => {
    if (cooldownRemaining === 0) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setCooldownRemaining((remaining) => Math.max(remaining - 1, 0))
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [cooldownRemaining])

  async function handleSubmit(event) {
    event.preventDefault()
    logContactDebug('Form submission started')

    if (submissionInProgress.current) {
      logContactDebug('Submission blocked', { reason: 'already_in_progress' })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const honeypotValue = String(formData.get('website') || '').trim()
    logContactDebug('EmailJS configuration check', {
      available: isEmailJsConfigured,
    })
    logContactDebug('Honeypot validation result', {
      filled: Boolean(honeypotValue),
    })

    if (honeypotValue) {
      logContactDebug('Validation failed', { reason: 'honeypot_filled' })
      setStatus({
        type: 'error',
        message: 'We could not submit this message. Please email directly instead.',
      })
      return
    }

    if (!isEmailJsConfigured) {
      logContactDebug('Validation failed', { reason: 'emailjs_not_configured' })
      setStatus({
        type: 'unavailable',
        message:
          'Message sending is not configured yet. Please use the direct email address below.',
      })
      return
    }

    const fullName = String(formData.get('fullName') || '').trim()
    const senderEmail = String(formData.get('email') || '').trim()
    const subject = String(formData.get('subject') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!fullName || !senderEmail || !subject || !message) {
      logContactDebug('Validation failed', { reason: 'required_field_missing' })
      setStatus({
        type: 'error',
        message: 'Please complete all fields before sending your message.',
      })
      return
    }

    if (!emailPattern.test(senderEmail)) {
      logContactDebug('Validation failed', { reason: 'invalid_email' })
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      })
      return
    }

    const elapsedSinceLastSubmission = Date.now() - lastSubmissionAt
    if (elapsedSinceLastSubmission < submissionCooldownMs) {
      const remaining = Math.ceil(
        (submissionCooldownMs - elapsedSinceLastSubmission) / 1000,
      )
      setCooldownRemaining(remaining)
      logContactDebug('Validation failed', { reason: 'submission_cooldown' })
      setStatus({
        type: 'error',
        message: `Please wait ${remaining} seconds before trying again.`,
      })
      return
    }

    logContactDebug('Validation passed')
    submissionInProgress.current = true
    lastSubmissionAt = Date.now()
    setCooldownRemaining(submissionCooldownSeconds)
    setIsSubmitting(true)
    setStatus({ type: 'sending', message: 'Sending message...' })

    try {
      logContactDebug('EmailJS request started')
      const response = await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: fullName,
          from_email: senderEmail,
          subject,
          message,
        },
        { publicKey: emailJsConfig.publicKey },
      )
      logContactDebug('EmailJS response received', { status: response.status })

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      })
      form.reset()
    } catch (error) {
      logContactDebug('EmailJS request failed', {
        name: error instanceof Error ? error.name : typeof error,
        status:
          error instanceof EmailJSResponseStatus ? error.status : undefined,
      })
      setStatus({
        type: 'error',
        message:
          error instanceof EmailJSResponseStatus
            ? `Your message could not be sent (status ${error.status}). Please try again or email directly.`
            : 'Your message could not be sent. Please try again or email directly.',
      })
    } finally {
      submissionInProgress.current = false
      setIsSubmitting(false)
    }
  }

  const hasStatus = status.message.length > 0
  const isSubmitDisabled = isSubmitting || cooldownRemaining > 0

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      onInvalid={(event) =>
        logContactDebug('Native validation failed', {
          field: event.target.name || event.target.id,
        })
      }
      aria-busy={isSubmitting}
    >
      {!isEmailJsConfigured && (
        <p className="contact-form-notice" role="status">
          Message sending is not configured yet. You can email me directly at{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}

      <div className="contact-form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          readOnly
          tabIndex={-1}
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-name">Full Name</label>
        <input
          autoComplete="name"
          autoFocus
          id="contact-name"
          maxLength={100}
          name="fullName"
          placeholder="Your name"
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-email">Email Address</label>
        <input
          autoComplete="email"
          id="contact-email"
          maxLength={254}
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          maxLength={150}
          name="subject"
          placeholder="What would you like to discuss?"
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          maxLength={5000}
          name="message"
          placeholder="Write your message..."
          required
          rows="4"
        />
      </div>

      {hasStatus && (
        <p
          className={`contact-form-status contact-form-status-${status.type}`}
          role={
            status.type === 'error' || status.type === 'unavailable'
              ? 'alert'
              : 'status'
          }
        >
          {status.message}
          {(status.type === 'error' || status.type === 'unavailable') && (
            <>
              {' '}
              <a href={`mailto:${email}`}>{email}</a>
            </>
          )}
        </p>
      )}

      <button
        className="contact-form-submit"
        disabled={isSubmitDisabled}
        type="submit"
      >
        {isSubmitting ? (
          <>
            <span className="contact-form-spinner" aria-hidden="true" />
            <span>Sending message...</span>
          </>
        ) : cooldownRemaining > 0 ? (
          `Try again in ${cooldownRemaining}s`
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  )
}

export default ContactForm
