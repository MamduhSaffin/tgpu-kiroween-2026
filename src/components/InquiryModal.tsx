import { useState, useEffect, useRef } from 'react'
import { X, Send, CheckCircle } from 'lucide-react'
import { saveInquiry } from '../lib/storage'
import type { Company } from '../data/companies'

interface Props {
  from: Company | null
  to: Company
  onClose: () => void
}

export default function InquiryModal({ from, to, onClose }: Props) {
  const fromName = from?.name ?? 'our company'
  const [message, setMessage] = useState(
    `Dear ${to.contactName},\n\nI represent ${fromName} and we are interested in exploring a potential partnership with ${to.name}.\n\nWe believe there is strong alignment in our sectors and target markets. I would welcome the opportunity to arrange a call to discuss this further.\n\nKind regards`
  )
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const closeRef = useRef<HTMLButtonElement>(null)
  const firstFocusRef = useRef<HTMLTextAreaElement>(null)

  // Trap focus to modal and handle Escape
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    firstFocusRef.current?.focus()

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  function handleSend(event: React.FormEvent) {
    event.preventDefault()
    const trimmedMessage = message.trim()
    if (trimmedMessage.length < 20) {
      setError('Please enter at least 20 characters so the recipient understands your enquiry.')
      return
    }
    setError('')
    saveInquiry({
      fromCompanyId: from?.id ?? 'guest',
      toCompanyId: to.id,
      message: trimmedMessage,
    })
    setSent(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      role="presentation"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h3 id="inquiry-title" className="font-semibold text-gray-900">Partnership Enquiry</h3>
            <p className="text-xs text-gray-500 mt-0.5">To: {to.name}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <CheckCircle size={48} className="text-emerald-500 mx-auto mb-3" />
            <h4 className="font-semibold text-gray-900 mb-1">Enquiry Saved</h4>
            <p className="text-sm text-gray-500 mb-1">Your enquiry has been stored locally in your browser.</p>
            <p className="text-xs text-gray-400 italic">
              This is a demo prototype. No real message was sent to {to.contactName}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-6 py-2 rounded-xl bg-tgpu-navy text-white text-sm font-medium hover:bg-tgpu-blue transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="p-5 space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
              ⓘ Demo prototype — enquiries are saved to localStorage only. No real email is sent to {to.contactName}.
            </div>

            {from && (
              <div className="text-xs text-gray-500">
                Sending as: <span className="font-medium text-gray-700">{from.name}</span>
              </div>
            )}

            <div>
              <label htmlFor="inquiry-message" className="text-xs font-medium text-gray-700 mb-1 block">
                Message
              </label>
              <textarea
                id="inquiry-message"
                ref={firstFocusRef}
                rows={8}
                value={message}
                onChange={e => setMessage(e.target.value)}
                maxLength={2000}
                aria-describedby={error ? 'inquiry-error' : 'inquiry-hint'}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-tgpu-navy/20 focus:border-tgpu-navy transition"
              />
              <div className="flex justify-between mt-1 text-xs text-gray-400">
                {error ? (
                  <span id="inquiry-error" role="alert" className="text-red-600">{error}</span>
                ) : (
                  <span id="inquiry-hint">Minimum 20 characters</span>
                )}
                <span>{message.length}/2000</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-tgpu-navy text-white text-sm font-medium hover:bg-tgpu-blue transition-colors flex items-center justify-center gap-2"
              >
                <Send size={14} aria-hidden="true" /> Save Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
