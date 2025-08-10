import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Solutions from './components/Solutions'
import Projects from './components/Projects'
import Calculators from './components/Calculators'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Solutions />
        <Projects />
        <Calculators />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
