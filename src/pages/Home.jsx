import Catalog from './Catalog.jsx'
import Closing from './Closing.jsx'
import Examples from './Examples.jsx'
import Hero, { HeroShot } from './Hero.jsx'
import LightColor from './LightColor.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <HeroShot />
      <LightColor />
      <Examples />
      <Catalog />
      <Closing />

      <SiteFooter />
    </>
  )
}
