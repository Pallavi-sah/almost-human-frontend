import Intro from './components/layout/Intro'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero/Hero'
import Services from './components/sections/Services/Services'
import Paths from './components/sections/Paths/Paths'
import Approach from './components/sections/Approach/Approach'
import Lifecycle from './components/sections/Lifecycle/Lifecycle'
import About from './components/sections/About/About'
import Pricing from './components/sections/Pricing/Pricing'
import Faq from './components/sections/Faq/Faq'
import Banner from './components/sections/Closing/Banner'
import BriefModal from './components/sections/Closing/BriefModal'
import MatchModal from './components/sections/Closing/MatchModal'

export default function App() {
  return (
    <div className="desk-scale" data-design-root>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Paths />
        <Approach />
        <Lifecycle />
        <About />
        <Pricing />
        <Faq />
        <Banner />
      </main>
      <Footer />
      <BriefModal />
      <MatchModal />
    </div>
  )
}
