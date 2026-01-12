import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaLeaf } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'consumer',
    phone: '',
    location: { city: '', state: '', country: 'India' }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      phone: formData.phone,
      location: formData.location
    });

    if (result.success) {
      navigate('/consumer-dashboard');
    } else {
      setError(result.message || 'Registration failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FaLeaf className="text-6xl md:text-7xl text-primary-600" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-3 text-xl md:text-2xl font-bold text-gray-700">Join FarmConnect as a consumer</p>
        </div>

        <div className="bg-white py-8 md:py-10 px-6 md:px-8 shadow-md rounded-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-800 px-5 py-4 rounded-lg text-lg md:text-xl font-bold">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="John Doe"
              />
            </div>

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
              <label htmlFor="phone" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Phone (Optional)
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="+91 1234567890"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  value={formData.location.city}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { ...formData.location, city: e.target.value }
                  })}
                  className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="City"
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                  State
                </label>
                <input
                  id="state"
                  type="text"
                  value={formData.location.state}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { ...formData.location, state: e.target.value }
                  })}
                  className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="State"
                />
              </div>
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

            <div>
              <label htmlFor="confirmPassword" className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-5 py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-4 px-6 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition text-lg md:text-xl font-bold"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-base md:text-lg font-bold text-gray-700">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-bold">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

