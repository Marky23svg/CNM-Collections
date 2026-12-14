import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Collections from './sections/Collections'
import Services from './sections/Services'
import About from './sections/About'
import Gallery from './sections/Gallery'
import HowToOrder from './sections/HowToOrder'
import Contact from './sections/Contact'
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main><Hero /><Collections /><Services /><About /><Gallery /><HowToOrder /><Contact /></main>
      <Footer />
    </MotionConfig>
  )
}
