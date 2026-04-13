import {
  CONTACT_AVAILABILITY,
  CONTACT_CHANNELS,
  CONTACT_CTA,
} from '../constants/portfolioData'

function getAnchorProps(href) {
  if (href.startsWith('http://') || href.startsWith('https://')) {
    return {
      target: '_blank',
      rel: 'noreferrer',
    }
  }

  return {}
}

function ContactIcon({ id }) {
  if (id === 'email') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7.5h18v9A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m4 8 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 9.2v8.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M7 6.8a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z" fill="currentColor" />
        <path d="M12 17.8v-4.3c0-1.5.8-2.4 2-2.4s2 .9 2 2.4v4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 13.7v-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  if (id === 'twitter') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 5h4.2l3 4.2L15.9 5H19l-5.2 6.3L19.5 19h-4.2l-3.3-4.5L8.2 19H5l5.6-6.8L5 5Z" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18c-3.3 1-3.3-1.7-4.6-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 21v-3.2c0-1 .1-1.5-.5-2 2.4-.3 5-1.2 5-5.4a4.2 4.2 0 0 0-1.1-2.9 3.9 3.9 0 0 0-.1-2.9s-.9-.3-3 1.1a10.4 10.4 0 0 0-5.6 0c-2.1-1.4-3-1.1-3-1.1a3.9 3.9 0 0 0-.1 2.9A4.2 4.2 0 0 0 4 10.4c0 4.2 2.6 5.1 5 5.4-.6.5-.6 1.2-.6 2V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ContactSection() {
  return (
    <section className="contact-shell" id="contact" aria-labelledby="contact-title">
      <header className="contact-intro">
        <h2 id="contact-title">Contact</h2>
        <p>Channels for project collaborations and opportunities</p>
      </header>

      <p className="contact-availability">
        <span className="contact-availability-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
        </span>
        {CONTACT_AVAILABILITY}
      </p>

      <div className="contact-grid" aria-label="Contact channels">
        {CONTACT_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            className="contact-card"
            href={channel.href}
            {...getAnchorProps(channel.href)}
          >
            <span className={`contact-card-icon contact-card-icon--${channel.tone}`} aria-hidden="true">
              <ContactIcon id={channel.id} />
            </span>

            <span className="contact-card-copy">
              <span className="contact-card-label">{channel.label}</span>
              <span className="contact-card-value">{channel.value}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="contact-cta">
        <h3>{CONTACT_CTA.title}</h3>
        <p>{CONTACT_CTA.summary}</p>

        <a
          className="contact-cta-action"
          href={CONTACT_CTA.actionHref}
          {...getAnchorProps(CONTACT_CTA.actionHref)}
        >
          {CONTACT_CTA.actionText}
        </a>
      </div>
    </section>
  )
}

export default ContactSection