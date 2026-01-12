import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const FindFarmers = lazy(() => import('./pages/FindFarmers'));
const Education = lazy(() => import('./pages/Education'));
const FarmerStories = lazy(() => import('./pages/FarmerStories'));
const FarmerProfile = lazy(() => import('./pages/FarmerProfile'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const FarmerRegister = lazy(() => import('./pages/FarmerRegister'));
const FarmerDashboard = lazy(() => import('./pages/FarmerDashboard'));
const ConsumerDashboard = lazy(() => import('./pages/ConsumerDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/find-farmers" element={<FindFarmers />} />
              <Route path="/education" element={<Education />} />
              <Route path="/farmer-stories" element={<FarmerStories />} />
              <Route path="/farmer/:id" element={<FarmerProfile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/join-as-farmer" element={<FarmerRegister />} />
              <Route
                path="/farmer-dashboard"
                element={
                  <ProtectedRoute role="farmer">
                    <FarmerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/consumer-dashboard"
                element={
                  <ProtectedRoute role="consumer">
                    <ConsumerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

