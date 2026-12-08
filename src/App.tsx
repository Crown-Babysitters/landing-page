import { useEffect } from 'react'
import { ApplyPage } from './apply/ApplyPage'
import { ApplyCta } from './components/ApplyCta'
import { Benefits } from './components/Benefits'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { FoundersNote } from './components/FoundersNote'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { Requirements } from './components/Requirements'
import { ShareFab } from './components/ShareFab'
import { useHashView } from './hooks/useHashView'
import { useReveal } from './hooks/useReveal'

function Landing() {
  useReveal()

  // Al volver desde el formulario a una sección (#faq, #requisitos…), baja hasta ella.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const el = id ? document.getElementById(id) : null
    if (el) {
      if (el instanceof HTMLDetailsElement) el.open = true
      el.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <FoundersNote />
        <Benefits />
        <Process />
        <Requirements />
        <Faq />
        <ApplyCta />
      </main>
      <Footer />
    </>
  )
}

function App() {
  const view = useHashView()

  useEffect(() => {
    if (view === 'apply') window.scrollTo(0, 0)
  }, [view])

  return (
    <>
      {view === 'apply' ? <ApplyPage /> : <Landing />}
      <ShareFab />
    </>
  )
}

export default App
