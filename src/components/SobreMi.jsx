import { useTranslation } from 'react-i18next'
import CV from '../assets/media/CV_JoseLuisDiaz_20262 (1).pdf'

const TECNOLOGIAS = [
  'React',
  'Vite',
  'TailwindCSS',
  'Node.js',
  'Express',
  'MySQL',
  'Kotlin',
  'n8n',
  'Three.js',
]

const SobreMi = () => {
  const { t } = useTranslation()

  return (
    <section
      id="sobre-mi"
      className="flex min-h-screen items-center border-b border-white/5 py-24"
    >
      {/**Una columna en móbil y dos columnas desde md. */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/**Columna izquierda: texto */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            JOSÉ LUIS <br /> <span className='bg-linear-to-r from-neon-cyan to-neon-violet bg-clip-text text-transparent'>DÍAZ ALONSO</span> 
          </h1>
          <p className="mt-2 text-lg font-semibold text-neon-cyan">
            {t('about.title')}
          </p>
          <p className="mt-6 text-2xl font-semibold text-white">
            {t('hero.tagline')}
          </p>
          <p className="mt-4 max-w-prose text-white/60">
            {t('about.paragraph1')}
          </p>
          <p className="mt-2 max-w-prose text-white/60">
            {t('about.paragraph2')}
          </p>
          <p className="mt-2 max-w-prose text-white/60">
            {t('about.paragraph3')}
          </p>
          {/**Botones */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={CV}
              download='CV_JoseLuisDiazAlonso.pdf'
              className="rounded-lginline-flex w-full items-center justify-center gap-2 rounded-xl
bg-linear-to-r from-neon-cyan to-neon-violet px-6 py-3
font-semibold text-ink-950 shadow-neon transition hover:brightness-110
sm:w-auto
focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan"
            >
              {t('hero.downloadCV')}
            </a>
            <a
              href="#proyectos"
              className="rounded-lg inline-flex w-full items-center justify-center rounded-xl
border border-white/10 bg-ink-950/60 px-6 py-3
font-semibold text-white transition-colors
hover:border-neon-cyan/50 hover:text-neon-cyan
sm:w-auto
focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan "
            >
              {t('hero.viewProjects')}
            </a>
          </div>
          {/**Tiker de Tecnologías */}
          <ul className="mt-10 flex flex-wrap justify-center gap-2 md:justify-start">
            {TECNOLOGIAS.map((tec) => (
              <li
                key={tec}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/70"
              >
                {tec}
              </li>
            ))}
          </ul>
        </div>

        {/**Columna visual: placeholder estático hasta CARD-07 */}
        <div className="mx-auto max-w-xs md:max-w-md flex aspect-square order-first md:order-none w-full max-w-md items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-white/30">
          3D
        </div>
      </div>
    </section>
  )
}
export default SobreMi
