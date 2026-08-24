import { useState, type FormEvent } from 'react'
import { PROFILE } from '../data/portfolio'
import { useCardLight } from '../hooks/useCardLight'
import { Reveal } from './Reveal'

export function Contact() {
  const [sent, setSent] = useState(false)
  const { onPointerMove } = useCardLight()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const subject = String(data.get('subject') || 'Portfolio inquiry').trim()
    const message = String(data.get('message') || '').trim()

    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    if (PROFILE.email) {
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${body}`
      window.location.href = mailto
    } else {
      const composed = `Subject: ${subject}\nName: ${name}\nEmail: ${email}\n\n${message}`
      void navigator.clipboard?.writeText(composed)
      window.open(PROFILE.linkedin, '_blank', 'noreferrer')
    }
    setSent(true)
    form.reset()
  }

  return (
    <section id="contact" className="section-pad border-t border-line bg-ink-soft/50">
      <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal from="left">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mt-4 max-w-md text-mist">
            Have a project in mind? Want to collaborate or just say hi? Send a message — I&apos;ll
            get back as soon as possible.
          </p>
        </Reveal>

        <Reveal from="right" delay={80}>
          <form
            onSubmit={onSubmit}
            className="surface card-light rounded-2xl p-6 sm:p-8"
            onPointerMove={onPointerMove}
          >
            <h3 className="font-display text-xl font-semibold text-ink">Send a message</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-1">
                <span className="mb-1.5 block text-sm text-mist">Your name *</span>
                <input
                  required
                  name="name"
                  className="w-full rounded-xl border border-line bg-snow px-3.5 py-2.5 text-ink outline-none transition focus:border-accent"
                />
              </label>
              <label className="block sm:col-span-1">
                <span className="mb-1.5 block text-sm text-mist">Email address *</span>
                <input
                  required
                  type="email"
                  name="email"
                  className="w-full rounded-xl border border-line bg-snow px-3.5 py-2.5 text-ink outline-none transition focus:border-accent"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm text-mist">Subject</span>
                <input
                  name="subject"
                  className="w-full rounded-xl border border-line bg-snow px-3.5 py-2.5 text-ink outline-none transition focus:border-accent"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm text-mist">Message *</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="w-full resize-y rounded-xl border border-line bg-snow px-3.5 py-2.5 text-ink outline-none transition focus:border-accent"
                />
              </label>
            </div>
            <button type="submit" className="btn-primary mt-6">
              Send message
            </button>
            {sent && (
              <p className="mt-3 text-sm text-accent">
                {PROFILE.email
                  ? `Opening your email client… If nothing opens, write to ${PROFILE.email}.`
                  : 'Thanks — your message is ready to send.'}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
