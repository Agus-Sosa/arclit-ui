import { useState } from 'react'
import Catalog from './Catalog.jsx'
import Closing from './Closing.jsx'
import Examples from './Examples.jsx'
import Hero, { HeroShot } from './Hero.jsx'
import LightColor from './LightColor.jsx'
import LightThread from './LightThread.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function Home() {
  const [on, setOn] = useState(true)
  return (
    <>
      <LightThread on={on} />
      <Hero on={on} onChange={setOn} />
      <HeroShot />
      <LightColor on={on} />
      <Examples />
      <Catalog />
      <Closing on={on} />

      <SiteFooter />
    </>
  )
}
