
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import FooterTicker from './components/FooterTicker';

// Pages
import Home from './pages/Home';
import ProfessionalEducation from './pages/ProfessionalEducation';
import PatientEducation from './pages/PatientEducation';
import Research from './pages/Research';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import SiteMap from './pages/SiteMap';
import Queries from './pages/Queries';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

const App = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col pb-10 bg-slate-50">
        <Header />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prof-ed" element={<ProfessionalEducation />} />
            <Route path="/patient-ed" element={<PatientEducation />} />
            <Route path="/research" element={<Research />} />
            <Route path="/products" element={<Products />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/site-map" element={<SiteMap />} />
            <Route path="/queries" element={<Queries />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <FooterTicker />
      </div>
    </HashRouter>
  );
};

export default App;
