import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Platform } from './components/Platform'
import { Products } from './components/Products'
import { Patents } from './components/Patents'
import { Markets } from './components/Markets'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Platform />
        <Products />
        <Patents />
        <Markets />
        <Contact />
      </main>
    </>
  )
}
