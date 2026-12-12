import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import DarshanGuidePage from './pages/DarshanGuidePage';
import HowToReachPage from './pages/HowToReachPage';
import WhereToStayPage from './pages/WhereToStayPage';
import KumaonCircuitPage from './pages/KumaonCircuitPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="darshan-guide" element={<DarshanGuidePage />} />
          <Route path="how-to-reach" element={<HowToReachPage />} />
          <Route path="where-to-stay" element={<WhereToStayPage />} />
          <Route path="kumaon-circuit" element={<KumaonCircuitPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
