import { About } from './sections/About'
import { Explore } from './sections/Explore'
import { FeaturedKit } from './sections/FeaturedKit'
import { Hero } from './sections/Hero'

/** Página inicial: composição das seções. */
export function Home() {
  return (
    <>
      <Hero />
      <FeaturedKit />
      <Explore />
      <About />
    </>
  )
}
