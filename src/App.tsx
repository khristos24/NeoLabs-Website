import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Partnerships from './pages/Partnerships';
import Calculator from './pages/Calculator';
import About from './pages/About';
import Contact from './pages/Contact';
import VibeCodingLanding from './pages/vibe-coding/Landing';
import HowItWorks from './pages/vibe-coding/HowItWorks';
import AccessSystem from './pages/vibe-coding/AccessSystem';
import Pricing from './pages/vibe-coding/Pricing';
import Admin from './pages/vibe-coding/Admin';
import AppSync from './pages/vibe-coding/AppSync';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/stack" element={<Partnerships />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/vibe-coding" element={<VibeCodingLanding />} />
          <Route path="/vibe-coding/how-it-works" element={<HowItWorks />} />
          <Route path="/vibe-coding/access" element={<AccessSystem />} />
          <Route path="/vibe-coding/pricing" element={<Pricing />} />
          <Route path="/vibe-coding/admin" element={<Admin />} />
          <Route path="/vibe-coding/sync" element={<AppSync />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
