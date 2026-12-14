import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui.jsx'
import Catalog from './Catalog.jsx'
import Examples from './Examples.jsx'
import Hero, { HeroShot } from './Hero.jsx'
import LightColor from './LightColor.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <HeroShot />
      <LightColor />
      <Examples />
      <Catalog />

      <section className="border-t border-line py-12">
        <h2 className="font-display text-2xl font-bold tracking-tight">Empezá por el principio</h2>
        <p className="mt-3 max-w-lg text-muted">La instalación, los componentes y el color de la luz, en orden.</p>
        <div className="mt-6">
          <Button as={Link} to="/componentes/instalacion" shape="rect">
            Ir a la instalación
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </>
  )
}
