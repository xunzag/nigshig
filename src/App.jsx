import Nav         from './components/Nav'
import Hero        from './components/Hero'
import Roster      from './components/Roster'
import SpikeBanner from './components/SpikeBanner'
import Audit       from './components/Audit'
import Choach      from './components/Choach'
import Clips       from './components/Clips'
import Divider     from './components/Divider'
import Lore        from './components/Lore'
import Footer      from './components/Footer'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <>
      <Nav />
      <Hero />
      <Roster />
      <SpikeBanner
        message="SPIKE PLANTED"
        sub="ACCOUNTABILITY HAS BEEN PLANTED · DEFUSE TIME: NEVER"
      />
      <Audit />
      <SpikeBanner
        message="EVIDENCE SEALED"
        sub="CASE FILE: NIG SHIG DYNASTY · VALENCIA TOWN MUNICIPAL COURT"
      />
      <Choach />
      <Clips />
      <Divider />
      <Lore />
      <Footer />
    </>
  )
}
