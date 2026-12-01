import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { Welcome } from './pages/Welcome';
import { Home } from './pages/Home';
import { Favorites } from './pages/Favorites';
import { Points } from './pages/Points';
import { Orders } from './pages/Orders';
import { useUIStore } from './store';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isWelcomeShown } = useUIStore();
  return isWelcomeShown ? <>{children}</> : <Navigate to="/welcome" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/welcome" element={<Welcome />} />
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/welcome" replace />} />
            <Route path="/" element={<Home />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="points" element={<Points />} />
            <Route path="orders" element={<Orders />} />
          </Route>
          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}