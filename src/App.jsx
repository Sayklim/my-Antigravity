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
import DigitalReformPage from './pages/DigitalReformPage';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import InformationCenter from './pages/InformationCenter';
import Downloads from './pages/Downloads';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/sectors" element={<Sectors />} />
        <Route path="/sectors/:id" element={<SectorDetail />} />
        <Route path="/digital-reform" element={<DigitalReformPage />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/information-center" element={<InformationCenter />} />
        <Route path="/downloads" element={<Downloads />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Layout><div className="p-20 text-center font-black text-4xl text-blue-950">404 - Page Not Found</div></Layout>} />
    </Routes>
  );
}

export default App;
