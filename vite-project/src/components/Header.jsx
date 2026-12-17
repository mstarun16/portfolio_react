import { useState } from 'react'
import portfolioData from '../data/portfolioData.json'

const { personal, navigation } = portfolioData

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="topbar">
      <h1 className="brand">
        <a href="#home" aria-label={`${personal.name} home`}>{personal.name}</a>
      </h1>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="main-navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

export default Header
