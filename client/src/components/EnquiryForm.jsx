import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { FORM_ENDPOINT, whatsappLink } from '../config/constants'

const MAX_UPLOAD_MB = 10
const inputClass =
  'w-full px-4 py-3 rounded-xl bg-brand-blue-dark border border-brand-green/30 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-green-accent transition'

function Field({ field, id }) {
  const { name, label, type = 'text', required, options, placeholder, wide, ...rest } = field
  const shared = { id, name, required, className: inputClass, ...rest }
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
        {label}{required && ' *'}
      </label>
      {type === 'select' ? (
        <select {...shared} defaultValue="">
          <option value="">Select…</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea {...shared} rows={4} placeholder={placeholder} />
      ) : (
        <input {...shared} type={type} placeholder={placeholder} />
      )}
    </div>
  )
}

/**
 * groups: [{ title?, fields: [{ name, label, type, required, options, wide }] }]
 * Posts to FORM_ENDPOINT when configured, otherwise opens WhatsApp with the
 * enquiry written out (WhatsApp links cannot carry attachments).
 */
export default function EnquiryForm({ heading, subject, groups, uploadLabel, accept, submitLabel }) {
  const uid = useId()
  const [status, setStatus] = useState(null)
  const [fallbackUrl, setFallbackUrl] = useState('')
  const [hasFiles, setHasFiles] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return // honeypot: only bots fill this in

    const files = data.getAll('attachment').filter((f) => f.size > 0)
    if (files.reduce((sum, f) => sum + f.size, 0) > MAX_UPLOAD_MB * 1024 * 1024) {
      setStatus('too-large')
      return
    }

    const lines = groups
      .flatMap((g) => g.fields)
      .map(({ name, label }) => [label, String(data.get(name) || '').trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
    const url = whatsappLink([subject, '', ...lines].join('\n'))
    setFallbackUrl(url)
    setHasFiles(files.length > 0)

    if (!FORM_ENDPOINT) {
      window.open(url, '_blank', 'noopener,noreferrer')
      setStatus('whatsapp')
      return
    }

    setStatus('sending')
    data.append('_subject', subject)
    if (!files.length) data.delete('attachment')
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(`Form service responded ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const whatsappAnchor = (text) => (
    <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="underline text-brand-green-accent">{text}</a>
  )

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8 section-card space-y-6">
      {heading && <h2 className="text-xl font-semibold text-white">{heading}</h2>}
      {groups.map((group, i) => (
        <fieldset key={group.title || i}>
          {group.title && <legend className="text-lg font-semibold text-brand-green-accent mb-4">{group.title}</legend>}
          <div className="grid sm:grid-cols-2 gap-5">
            {group.fields.map((f) => <Field key={f.name} field={f} id={`${uid}-${f.name}`} />)}
          </div>
        </fieldset>
      ))}

      <div>
        <label htmlFor={`${uid}-file`} className="block text-sm font-medium text-gray-300 mb-1">{uploadLabel}</label>
        <input id={`${uid}-file`} name="attachment" type="file" multiple accept={accept} className="w-full text-sm text-gray-400 file:mr-4 file:px-4 file:py-2.5 file:rounded-lg file:border-0 file:bg-brand-green file:text-white file:cursor-pointer" />
        <p className="text-xs text-gray-400 mt-1">
          {FORM_ENDPOINT
            ? `Up to ${MAX_UPLOAD_MB} MB in total.`
            : 'The form opens WhatsApp with your details filled in. Please attach your files in that chat.'}
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div aria-live="polite" className="text-sm empty:hidden">
        {status === 'sent' && <p className="text-green-400">Thank you. Your enquiry has been sent. Our team will review your information and contact you regarding the next steps.</p>}
        {status === 'whatsapp' && (
          <p className="text-green-400">
            Your enquiry is ready in WhatsApp. Press send there to complete it{hasFiles && ', then attach your files in the chat'}. Didn’t open? {whatsappAnchor('Open WhatsApp')}
          </p>
        )}
        {status === 'too-large' && <p className="text-red-400">Your files are larger than {MAX_UPLOAD_MB} MB in total. Please choose smaller files.</p>}
        {status === 'error' && <p className="text-red-400">We could not send your enquiry. Please try again, or {whatsappAnchor('send it on WhatsApp')}.</p>}
      </div>

      <button type="submit" disabled={status === 'sending'} className="w-full btn-primary disabled:opacity-50">
        {status === 'sending' ? 'Sending…' : submitLabel}
      </button>
      <p className="text-xs text-gray-400">
        By submitting, you acknowledge our <Link to="/privacy-policy" className="underline hover:text-white">Privacy Policy</Link>.
      </p>
    </form>
  )
}
