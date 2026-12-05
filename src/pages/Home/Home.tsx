import { About } from './sections/About'
import { Explore } from './sections/Explore'
import { Hero } from './sections/Hero'

/** Página inicial: composição das seções. */
export function Home() {
  return (
    <>
      <Hero />
      <Explore />
      <About />
    </>
  )
}
