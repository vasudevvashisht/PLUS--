import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import InterviewsPage from './pages/InterviewsPage';
import ServicesPage from './pages/ServicesPage';
import ArtistsPage from './pages/ArtistsPage';
import ExhibitionsPage from './pages/ExhibitionsPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';

const AppContent: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen text-black">
      <Header />
      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/interviews" element={<InterviewsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/exhibitions" element={<ExhibitionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;