export function SocialIcon({ name }) {
  if (name === 'LinkedIn') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" /></svg>
  }
  if (name === 'GitHub') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .7Z" /></svg>
  }
  if (name === 'WhatsApp') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.55 0 .23 5.31.23 11.83c0 2.09.55 4.13 1.59 5.92L.12 24l6.4-1.68a11.8 11.8 0 0 0 5.55 1.41h.01c6.51 0 11.84-5.31 11.84-11.83 0-3.16-1.23-6.13-3.4-8.42ZM12.08 21.7h-.01a9.79 9.79 0 0 1-5-1.37l-.36-.21-3.8 1 1.02-3.7-.23-.38a9.81 9.81 0 0 1-1.51-5.21c0-5.43 4.43-9.85 9.88-9.85a9.8 9.8 0 0 1 6.98 2.89 9.79 9.79 0 0 1 2.9 6.98c0 5.43-4.43 9.85-9.87 9.85Z" /></svg>
  }
  if (name === 'Instagram') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.25" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor" /></svg>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.25" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor" /></svg>
}

function SocialLinks({ links, className = 'social-links' }) {
  return (
    <div className={className} aria-label="Social media">
      {links.map((social) => (
        <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} title={social.name}>
          <SocialIcon name={social.name} />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
