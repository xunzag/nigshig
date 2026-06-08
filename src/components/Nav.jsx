import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="nav-brand">
        <div className="nav-mark"><img src="/assets/logo.jpg" alt="Nig Shig" /></div>
        <div className="nav-wordmark">NIG SHIG</div>
      </div>
      <div className="nav-links">
        <a href="#roster">Roster</a>
        <a href="#audit">Audit</a>
        <a href="#choach">Choach</a>
        <a href="#clips">Clips</a>
        <a href="#lore">Lore</a>
      </div>
      <a href="#join" className="nav-cta">Join the Shig</a>
    </nav>
  )
}
