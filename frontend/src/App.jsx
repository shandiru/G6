// Root router wiring Royal Purple, Soft Gold, and Lavender Mist theme, FittingBagProvider, GrainOverlay, FloatingActionCart, and public/admin layouts.
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import AdminDashboardPage from './admin/AdminDashboardPage';
import AdminLoginPage from './admin/AdminLoginPage';
import BoutiqueLoader from './components/BoutiqueLoader';
import FloatingActionCart from './components/FloatingActionCart';
import Footer from './components/Footer';
import GrainOverlay from './components/GrainOverlay';
import Navbar from './components/Navbar';
import ScrollProgressThread from './components/ScrollProgressThread';
import ScrollToTop from './components/ScrollToTop';
import { FittingBagProvider } from './context/FittingBagContext';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServicesPage from './pages/ServicesPage';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF3E8] text-[#3F1D38] overflow-x-hidden relative">
      <GrainOverlay />
      <ScrollProgressThread />
      <Navbar />
      <FloatingActionCart />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <FittingBagProvider>
        <BoutiqueLoader />
        <BrowserRouter>
          <ScrollToTop />
          <AnimatedRoutes />
        </BrowserRouter>
      </FittingBagProvider>
    </MotionConfig>
  );
}
