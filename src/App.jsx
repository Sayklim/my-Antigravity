import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Sectors = lazy(() => import('./pages/Sectors'));
const News = lazy(() => import('./pages/News'));
const Contact = lazy(() => import('./pages/Contact'));
const SectorDetail = lazy(() => import('./pages/details/SectorDetail'));
const NewsDetail = lazy(() => import('./pages/details/NewsDetail'));
const ImpactScenarioDetail = lazy(() => import('./pages/details/ImpactScenarioDetail'));
const DigitalReformPage = lazy(() => import('./pages/DigitalReformPage'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ProtectedRoute = lazy(() => import('./components/auth/ProtectedRoute'));
const InformationCenter = lazy(() => import('./pages/InformationCenter'));
const InfoDetail = lazy(() => import('./pages/details/InfoDetail'));
const KoboRecordDetail = lazy(() => import('./pages/details/KoboRecordDetail'));
const Downloads = lazy(() => import('./pages/Downloads'));

function App() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/sectors/:id" element={<SectorDetail />} />
          <Route path="/digital-reform" element={<DigitalReformPage />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/impact/:id" element={<ImpactScenarioDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/info" element={<InformationCenter />} />
          <Route path="/information-center" element={<Navigate to="/info" replace />} />
          <Route path="/info/:id" element={<InfoDetail />} />
          <Route path="/survey-record/:id" element={<KoboRecordDetail />} />
          <Route path="/downloads" element={<Downloads />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Layout><div className="p-20 text-center font-black text-4xl text-blue-950">404 - ገጹ አልተገኘም (Page Not Found)</div></Layout>} />
      </Routes>
    </Suspense>
  );
}

export default App;
