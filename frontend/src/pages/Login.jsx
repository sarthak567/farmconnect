import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaLeaf } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Redirect based on role from login result
      const userRole = result.user?.role;
      
      if (userRole === 'admin') {
        navigate('/admin-dashboard');
      } else if (userRole === 'farmer') {
        navigate('/farmer-dashboard');
      } else if (userRole === 'consumer') {
        navigate('/consumer-dashboard');
      } else {
        navigate('/');
      }
      setLoading(false);
    } else {
      setError(result.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FaLeaf className="text-6xl md:text-7xl text-primary-600" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">Login to FarmConnect</h2>
          <p className="mt-3 text-xl md:text-2xl font-bold text-gray-700">Access your account</p>
        </div>

        <div className="bg-white py-8 md:py-10 px-6 md:px-8 shadow-md rounded-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-800 px-5 py-4 rounded-lg text-lg md:text-xl font-bold">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-4 px-6 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition text-lg md:text-xl font-bold"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base md:text-lg font-bold text-gray-700">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-600 hover:text-primary-700 font-bold">
                Register here
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-base md:text-lg font-bold text-gray-700">
            Default admin: admin@farmconnect.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

