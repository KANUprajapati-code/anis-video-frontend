import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SiteProvider } from './context/SiteContext';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScrollProvider from './components/common/SmoothScrollProvider';
import CinematicIntro from './components/common/CinematicIntro';
import PublicLayout from './components/layout/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import WeddingStoryPage from './pages/WeddingStoryPage';
import FilmsPage from './pages/FilmsPage';
import FilmDetailPage from './pages/FilmDetailPage';
import AlbumsPage from './pages/AlbumsPage';
import PackagesPage from './pages/PackagesPage';
import ContactPage from './pages/ContactPage';
import LocalSeoPage from './pages/LocalSeoPage';
import ClientGalleryPage from './pages/ClientGalleryPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <SiteProvider>
          <SmoothScrollProvider>
            <CinematicIntro />
            <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Private Client Gallery & Admin Routes (No Public Navbar/Footer) */}
            <Route path="/client-gallery/:galleryId" element={<ClientGalleryPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Public Pages */}
            <Route
              path="*"
              element={
                <PublicLayout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:slug" element={<ServiceDetailPage />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/stories/:slug" element={<WeddingStoryPage />} />
                    <Route path="/films" element={<FilmsPage />} />
                    <Route path="/films/:slug" element={<FilmDetailPage />} />
                    <Route path="/albums" element={<AlbumsPage />} />
                    <Route path="/packages" element={<PackagesPage />} />
                    <Route path="/contact" element={<ContactPage />} />

                    {/* Local SEO Landing Pages */}
                    <Route path="/wedding-photographer-gujarat" element={<LocalSeoPage variant="gujarat" />} />
                    <Route path="/wedding-photographer-ahmedabad" element={<LocalSeoPage variant="ahmedabad" />} />
                    <Route path="/gujarati-wedding-photography" element={<LocalSeoPage variant="gujarati" />} />
                    <Route path="/destination-wedding-kutch" element={<LocalSeoPage variant="kutch" />} />

                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </PublicLayout>
              }
            />
          </Routes>
          </BrowserRouter>
          </SmoothScrollProvider>
        </SiteProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
