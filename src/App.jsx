import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Gallery from './components/Gallery'
import Blog from './components/Blog'
import Testimonial from './components/Testimonial'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Team from './components/Team'
export default function App() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Blog />
        <Testimonial />
        <Team />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}

