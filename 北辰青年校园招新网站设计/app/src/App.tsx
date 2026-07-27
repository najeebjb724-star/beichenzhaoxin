import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Cases from './pages/Cases'
import Join from './pages/Join'
import { Navbar, Footer, ScrollToTop } from './components/deco'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/join" element={<Join />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
