import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Sectors from './pages/Sectors';
import News from './pages/News';
import Contact from './pages/Contact';
import SectorDetail from './pages/details/SectorDetail';
import NewsDetail from './pages/details/NewsDetail';
import Dashboard from './pages/admin/Dashboard';
import Login from './pages/admin/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DigitalReformPage from './pages/DigitalReformPage';

function App() {
  return (
    <Routes>
      {/* Public Routes - Wrapped in Main Layout */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/sectors" element={<Layout><Sectors /></Layout>} />
      <Route path="/sectors/:id" element={<Layout><SectorDetail /></Layout>} />
      <Route path="/news" element={<Layout><News /></Layout>} />
      <Route path="/news/:id" element={<Layout><NewsDetail /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/digital-reform" element={<Layout><DigitalReformPage /></Layout>} />

      {/* Auth Routes */}
      <Route path="/login" element={<Layout><Login /></Layout>} />

      {/* Admin Route - Standalone Layout */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Layout><div className="p-8 text-center text-red-600">404 - Page Not Found</div></Layout>} />
    </Routes>
  );
}

export default App;
