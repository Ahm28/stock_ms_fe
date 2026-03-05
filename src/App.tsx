import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import MainLayout from './components/organism/LayoutContent/MainLayout';
import UserPage from './pages/users/UsersPage';
import SparepartPage from './pages/sparepart/SparepartPage';
import SparepartDetailPage from './pages/sparepart/SparepartDetailPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<div className="text-white p-8">Dashboard (coming soon)</div>} />
        <Route path="/users" element={<UserPage />} />
        <Route path="/spareparts" element={<SparepartPage />} />
        <Route path="/spareparts/:id" element={<SparepartDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;