import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaLeaf, FaUser, FaSignOutAlt, FaTachometerAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    
    if (user.role === 'admin') return '/admin-dashboard';
    if (user.role === 'farmer') return '/farmer-dashboard';
    if (user.role === 'consumer') return '/consumer-dashboard';
    return null;
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-primary-100">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="flex justify-between items-center h-16 md:h-20 lg:h-24">
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 hover:opacity-80 transition" onClick={() => setMobileMenuOpen(false)}>
            <FaLeaf className="text-primary-600 text-2xl md:text-3xl lg:text-4xl" />
            <span className="text-xl md:text-2xl lg:text-3xl font-bold text-primary-700">FarmConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
            <Link to="/" className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold">
              Home
            </Link>
            <Link to="/find-farmers" className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold">
              Find Farmers
            </Link>
            <Link to="/education" className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold">
              How Organic Farming Works
            </Link>
            <Link to="/farmer-stories" className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold">
              Farmer Stories
            </Link>
            {!user && (
              <Link to="/join-as-farmer" className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold">
                Join as Farmer
              </Link>
            )}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3 md:space-x-4 lg:space-x-6">
            {user ? (
              <>
                {getDashboardLink() && (
                  <Link
                    to={getDashboardLink()}
                    className="flex items-center space-x-1 md:space-x-2 text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold"
                  >
                    <FaTachometerAlt className="text-base md:text-lg" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </Link>
                )}
                <div className="flex items-center space-x-2 md:space-x-3 text-base md:text-lg text-gray-800">
                  <FaUser className="text-base md:text-lg" />
                  <span className="hidden sm:inline max-w-[120px] md:max-w-none truncate font-semibold">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 md:space-x-2 text-base md:text-lg text-gray-800 hover:text-red-600 transition font-semibold"
                >
                  <FaSignOutAlt className="text-base md:text-lg" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-base md:text-lg lg:text-xl text-gray-800 hover:text-primary-600 transition font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 text-white px-4 md:px-6 lg:px-8 py-2 md:py-2.5 lg:py-3 rounded-lg hover:bg-primary-700 transition text-base md:text-lg lg:text-xl font-semibold shadow-md"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-800 text-2xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/find-farmers" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Find Farmers
              </Link>
              <Link to="/education" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                How Organic Farming Works
              </Link>
              <Link to="/farmer-stories" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                Farmer Stories
              </Link>
              {!user && (
                <Link to="/join-as-farmer" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                  Join as Farmer
                </Link>
              )}
              {user ? (
                <>
                  {getDashboardLink() && (
                    <Link
                      to={getDashboardLink()}
                      className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-left text-lg text-gray-800 hover:text-red-600 transition font-semibold"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-lg text-gray-800 hover:text-primary-600 transition font-semibold" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition text-lg font-semibold shadow-md text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

