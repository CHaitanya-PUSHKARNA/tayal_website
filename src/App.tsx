import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Gallery from './pages/Gallery'
import Analytics from './pages/Analytics'
import MachineDetail from './pages/MachineDetail'
import ProductDetail from './pages/ProductDetail'

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    } else {
      const element = document.getElementById(hash.slice(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/machines/:id" element={<MachineDetail />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          {/* Catch-all to Home */}
          <Route path="*" element={<Home />} />
        </Routes>

        <Footer />
        <FloatingActions />
      </div>
    </Router>
  )
}

export default App
