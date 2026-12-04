import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData.js'
import ContactForm from './ContactForm.jsx'

function ContactModal({ onClose }) {
  const dialogRef = useRef(null)
  const previouslyFocusedElement = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow

    if (!previouslyFocusedElement.current) {
      previouslyFocusedElement.current = document.activeElement
    }

    if (!dialog.open) {
      dialog.showModal()
    }

    dialog.querySelector('#contact-name')?.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow

      if (previouslyFocusedElement.current?.isConnected) {
        previouslyFocusedElement.current.focus()
      }
    }
  }, [])

  function handleDialogKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      dialogRef.current?.close()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const dialog = dialogRef.current
    const focusableElements = Array.from(
      dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0)
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    const activeElement = document.activeElement

    if (!firstElement || !lastElement) {
      event.preventDefault()
      dialog.focus()
    } else if (
      event.shiftKey &&
      (activeElement === firstElement ||
        activeElement === dialog ||
        !dialog.contains(activeElement))
    ) {
      event.preventDefault()
      lastElement.focus()
    } else if (
      !event.shiftKey &&
      (activeElement === lastElement ||
        activeElement === dialog ||
        !dialog.contains(activeElement))
    ) {
      event.preventDefault()
      firstElement.focus()
    }
  }

  function closeFromBackdrop(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      aria-describedby="contact-modal-description"
      onClick={closeFromBackdrop}
      onKeyDown={handleDialogKeyDown}
      onClose={onClose}
    >
      <div className="contact-modal-content">
        <header className="contact-modal-header">
          <div>
            <p className="contact-modal-eyebrow">A NOTE TO BEGIN</p>
            <h2 id="contact-modal-title">Let&apos;s talk.</h2>
          </div>
          <button
            className="contact-modal-close"
            type="button"
            aria-label="Close contact form"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <p id="contact-modal-description" className="contact-modal-description">
          Share a little about what you have in mind.
        </p>

        <ContactForm email={personalInfo.email} />
      </div>
    </dialog>
  )
}

export default ContactModal
