import { Shell } from '../../kit/Kit'
import { StoreProvider } from './store'
import { Navbar } from './Navbar'
import { Hero } from './Hero'
import { About, Partners } from './About'
import { Listings } from './Listings'
import { MapSection } from './MapSection'
import { Manage } from './Manage'
import { Agents, Cities, Process, Services } from './Experience'
import { Calculator, Contact, CTA, Footer, Journal, Testimonials } from './Closing'

export default function RealEstate() {
  return (
    <Shell slug="real-estate">
      <StoreProvider>
        <Navbar />
        <main>
          <Hero />
          <Partners />
          <About />
          <Listings />
          <MapSection />
          <Manage />
          <Services />
          <Process />
          <Cities />
          <Agents />
          <Testimonials />
          <Calculator />
          <Journal />
          <Contact />
          <CTA />
        </main>
        <Footer />
      </StoreProvider>
    </Shell>
  )
}
