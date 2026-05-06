import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import { ProtectedRoute } from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import MallAdminDashboard from './pages/MallAdminDashboard';
import ShopOwnerDashboard from './pages/ShopOwnerDashboard';
import CustomerUI from './pages/CustomerUI';
import { useAuthStore } from './hooks/useAuthStore';

// Temporary placeholder for routing based on role
function RoleBasedRedirect() {
  const { user } = useAuthStore();
  
  if (!user) return <Navigate to="/login" replace />;
  
  switch (user.role) {
    case 'SUPER_ADMIN':
      return <Navigate to="/admin/malls" replace />;
    case 'MALL_ADMIN':
      return <Navigate to="/mall-admin" replace />;
    case 'SHOP_OWNER':
      return <Navigate to="/shop-owner" replace />;
    case 'CUSTOMER':
      return <Navigate to="/customer" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes inside Layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<RoleBasedRedirect />} />
            
            {/* Admin & Owner Routes */}
            <Route path="/mall-admin" element={<MallAdminDashboard />} />
            <Route path="/shop-owner" element={<ShopOwnerDashboard />} />
            <Route path="/customer" element={<CustomerUI />} />
            <Route path="/admin/malls" element={<div className="p-8">Super Admin Malls (WIP)</div>} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
