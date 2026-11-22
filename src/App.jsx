import { useTranslation } from 'react-i18next'
import NavBar from './components/NavBar'
import { SECTIONS } from './sections/Sections'
import ScrollTopButton from './components/ScrollTopButton'
import SobreMi from './components/SobreMi'
import Background from './components/Background'

function App() {
  const { t } = useTranslation()

  return (
    <div className='relative isolate min-h-screen bg-ink-950'>
      <Background />
      <NavBar />
      <ScrollTopButton label={t('scrollTop')} />
      <SobreMi />

      {/* pt-nav: deja hueco para el navbar fijo */}
      <main className="pt-nav">
        {/* Secciones PROVISIONALES para probar navbar y scroll-spy.
            Cuando hagas cada card, sustituye su sección por el componente real
            (<About />, <Projects />...) manteniendo el mismo id. */}
        {SECTIONS.map((id) => (
          <section
            key={id}
            id={id}
            className={`flex min-h-screen items-center justify-center border-b border-white/5 `}
          >
          </section>
        ))}
      </main>
    </div>
  )
}

export default App
