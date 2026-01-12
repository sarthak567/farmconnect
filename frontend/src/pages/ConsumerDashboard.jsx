import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaCheckCircle, FaClock } from 'react-icons/fa';

const ConsumerDashboard = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [visited, setVisited] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [favoritesRes, visitedRes] = await Promise.all([
        axios.get('/api/consumers/favorites'),
        axios.get('/api/consumers/visited')
      ]);
      setFavorites(favoritesRes.data.favorites || []);
      setVisited(visitedRes.data.visited || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (farmerId) => {
    try {
      await axios.delete(`/api/consumers/favorites/${farmerId}`);
      setFavorites(favorites.filter(f => f._id !== farmerId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Consumer Dashboard</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Favorites */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Favorite Farmers</h2>
            {favorites.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <FaRegHeart className="text-4xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No favorite farmers yet</p>
                <Link
                  to="/find-farmers"
                  className="text-primary-600 hover:text-primary-700 mt-4 inline-block"
                >
                  Browse farmers →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {favorites.map((farmer) => (
                  <FarmerCard
                    key={farmer._id}
                    farmer={farmer}
                    onRemoveFavorite={() => removeFavorite(farmer._id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Visited Profiles */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Recently Visited</h2>
            {visited.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600">No visited profiles yet</p>
                <Link
                  to="/find-farmers"
                  className="text-primary-600 hover:text-primary-700 mt-4 inline-block"
                >
                  Browse farmers →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {visited.slice(0, 10).map((visit) => (
                  <FarmerCard
                    key={visit.farmerId._id}
                    farmer={visit.farmerId}
                    visitedAt={visit.visitedAt}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const FarmerCard = ({ farmer, onRemoveFavorite, visitedAt }) => {
  if (!farmer) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Link
              to={`/farmer/${farmer._id}`}
              className="text-lg font-semibold text-gray-900 hover:text-primary-600"
            >
              {farmer.farmName}
            </Link>
            {farmer.verificationStatus === 'verified' ? (
              <FaCheckCircle className="text-green-600" />
            ) : (
              <FaClock className="text-yellow-600" />
            )}
          </div>
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <FaMapMarkerAlt className="mr-1" />
            <span>{farmer.location?.city}, {farmer.location?.state}</span>
          </div>
          {farmer.crops && farmer.crops.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {farmer.crops.slice(0, 3).map((crop, idx) => (
                <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                  {crop}
                </span>
              ))}
            </div>
          )}
          {visitedAt && (
            <p className="text-xs text-gray-500 mt-2">
              Visited {new Date(visitedAt).toLocaleDateString()}
            </p>
          )}
        </div>
        {onRemoveFavorite && (
          <button
            onClick={onRemoveFavorite}
            className="text-red-500 hover:text-red-700 ml-4"
            title="Remove from favorites"
          >
            <FaHeart />
          </button>
        )}
      </div>
    </div>
  );
};

export default ConsumerDashboard;


