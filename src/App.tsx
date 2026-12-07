import { NavigationProvider } from './context/NavigationContext'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Closing } from './components/sections/Closing'
import { Hero } from './components/sections/Hero'
import { Introduction } from './components/sections/Introduction'
import { OOP } from './components/sections/OOP'
import { ScrollWorld } from './components/sections/ScrollWorld'
import { Structured } from './components/sections/Structured'
import { Theory } from './components/sections/Theory'

export default function App() {
  useSmoothScroll()

  return (
    <NavigationProvider>
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Introduction />
        <Theory />
        <ScrollWorld />
        <Structured />
        <OOP />
        <Closing />
      </main>
      <Footer />
    </NavigationProvider>
  )
}
