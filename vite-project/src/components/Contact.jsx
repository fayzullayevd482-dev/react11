import { useEffect, useRef, useState } from 'react'

const contactDetails = [
  {
    label: 'Hudud:',
    value: 'Bukhara, shahar',
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a8 8 0 0 0-8 8c0 5.2 8 12 8 12s8-6.8 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
      </svg>
    ),
  },
  {
    label: 'Email Adres:',
    value: 'mymail@mail.com',
    href: 'mailto:mymail@mail.com',
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7L3 7v2l9 5 9-5V7l-9 5Z" />
      </svg>
    ),
  },
  {
    label: "menga boglanish:",
    value: '90 511-70-17',
    href: 'tel:0012300000',
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.6 2h3.1l1.5 5.1-2.1 1.8a16 16 0 0 0 6 6l1.8-2.1 5.1 1.5v3.1a3 3 0 0 1-3.3 3A19 19 0 0 1 3.6 5.3 3 3 0 0 1 6.6 2Z" />
      </svg>
    ),
  },
]

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/YOUR_USERNAME', icon: 'f' },
  {
    name: 'Dribbble',
    href: 'https://dribbble.com/YOUR_USERNAME',
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M7 4.5c4.5 4 7.5 9 9 14.5M4 9c5.5 1 11 .5 15.5-2M5 17c3-4 8-6 14.5-5" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/772_fd',
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_USERNAME', icon: 'in' },
  { name: 'Behance', href: 'https://behance.net/YOUR_USERNAME', icon: 'Bē' },
]

function ContactForm({ isDark }) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const confirmationTimeout = useRef(null)
  const fieldClass = `w-full border-b border-[#e1e4e8] bg-transparent px-0 py-3 outline-none ${
    isDark
      ? 'text-white placeholder:text-white focus:border-white'
      : 'text-black placeholder:text-black focus:border-[#000000]'
  }`

  useEffect(() => {
    return () => {
      window.clearTimeout(confirmationTimeout.current)
    }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const telegramUsername = String(formData.get('telegram')).trim().replace(/^@/, '')
    const message = [
      `Subject: ${formData.get('subject')}`,
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Telegram: @${telegramUsername}`,
      `Location: ${formData.get('location')}`,
      `Budget: ${formData.get('budget')}`,
      '',
      `Message: ${formData.get('message')}`,
    ].join('\n')
    const telegramUrl = new URL(`https://t.me/${telegramUsername}`)
    telegramUrl.searchParams.set('text', message)
    window.open(telegramUrl.toString(), '_blank', 'noopener,noreferrer')
    form.reset()
    setIsSubmitted(true)
    window.clearTimeout(confirmationTimeout.current)
    confirmationTimeout.current = window.setTimeout(() => {
      setIsSubmitted(false)
    }, 4000)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <input
        aria-label="Name"
        autoComplete="name"
        className={fieldClass}
        name="name"
        placeholder="Ism*"
        required
      />
      <input
        aria-label="Email"
        autoComplete="email"
        className={fieldClass}
        name="email"
        placeholder="Email*"
        required
        type="email"
      />
      <input
        aria-label="Location"
        className={fieldClass}
        name="location"
        placeholder="Joylashuv  *"
        required
      />
      <input
        aria-label="Telegram"
        className={fieldClass}
        name="telegram"
        pattern="@?[A-Za-z0-9_]{5,32}"
        placeholder="Telegram username*"
        required
        title="Enter your Telegram username, with or without @"
      />
      <div className="grid grid-cols-2 gap-6">
        <input
          aria-label="Budget"
          className={`${fieldClass} min-w-0`}
          name="budget"
          placeholder="Byudjet*"
          required
        />
        <input
          aria-label="Subject"
          className={`${fieldClass} min-w-0`}
          name="subject"
          placeholder="Mavzu*"
          required
        />
      </div>
      <textarea
        aria-label="Message"
        className={`${fieldClass} min-h-12 resize-none`}
        name="message"
        placeholder="Xabar*"
        required
        rows="1"
      />
      <button
        data-scroll-reveal="up"
        className="inline-flex min-h-12 items-center gap-4 rounded-md bg-[#2b00ffcc] px-5 font-semibold text-white shadow-md transition hover:bg-[#0800ff]"
        type="submit"
      >
        Yuborish
        <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 14-8-4 8 4 8-14-8Zm0 0h10" />
        </svg>
      </button>
      {isSubmitted && (
        <p className="font-semibold text-green-700" role="status" aria-live="polite">
          Xabaringiz tasdiqlandi
        </p>
      )}
    </form>
  )
}

export default function Contact({ isDark, backgroundColor }) {
  return (
    <section
      className={`relative scroll-mt-[84px] py-20 transition-colors duration-300 sm:py-24 ${
        isDark ? 'bg-black' : ''
      }`}
      id="contact"
      aria-labelledby="contact-heading"
      style={{ backgroundColor: isDark ? '#000000' : backgroundColor }}
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <h2
          className={`mb-16 text-center text-4xl font-bold tracking-[-0.025em] sm:text-[44px] ${
            isDark ? 'text-white' : 'text-black'
          }`}
          id="contact-heading"
          data-scroll-reveal="up"
        >
          Contact
        </h2>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div data-scroll-reveal="left">
            <h3 className={`mb-6 text-4xl font-bold leading-tight tracking-[-0.025em] sm:text-[44px] ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              Keling, loyihangizni muhokama qilaylik
            </h3>
            <p
              className={`mb-16 max-w-[540px] text-[17px] leading-[1.8] sm:text-[19px] ${
                isDark ? 'text-white' : 'text-black'
              }`}
            >
              Frilans asosida ishlashga tayyorman. Agar men mos keladigan loyihangiz bo‘lsa, menga xabar yozing.</p>

            <div className="mb-14 space-y-8">
              {contactDetails.map(({ label, value, href, icon }, index) => (
                <div
                  className="flex items-center gap-4"
                  data-scroll-reveal={index % 2 === 0 ? 'left' : 'right'}
                  key={label}
                  style={{ '--scroll-reveal-delay': `${index * 80}ms` }}
                >
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-md bg-[#f5e8ff] text-[#000000]">
                    {icon}
                  </span>
                  <div>
                    <p className={`mb-1 text-sm ${isDark ? 'text-white' : 'text-black'}`}>{label}</p>
                    {href ? (
                      <a className={`font-semibold hover:text-[#2b44ff] ${isDark ? 'text-white' : 'text-black'}`} href={href}>
                        {value}
                      </a>
                    ) : (
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-black'}`}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-5">
              {socialLinks.map(({ name, href, icon }, index) => (
                <a
                  aria-label={name}
                  data-scroll-reveal="up"
                  style={{ '--scroll-reveal-delay': `${index * 45}ms` }}
                  className={`flex size-9 items-center justify-center font-bold transition hover:-translate-y-1 ${
                    isDark ? 'text-blue-300 hover:text-white' : 'text-[#362bff] hover:text-[#000000]'
                  }`}
                  href={href}
                  key={name}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div data-scroll-reveal="right">
            <p className={`mb-5 text-[17px] leading-[1.8] sm:text-[19px] ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              Mahsulot dizayni bo‘yicha ish yoki hamkorlik imkoniyatlarini muhokama qilishga doim tayyorman.
            </p>
            <ContactForm isDark={isDark} />
          </div>
        </div>
      </div>
    </section>
  )
}
