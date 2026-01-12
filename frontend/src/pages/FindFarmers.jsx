import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaMapMarkerAlt, FaCheckCircle, FaClock, FaLeaf, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { getImageUrl } from '../config';

const FindFarmers = () => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: '',
    crop: '',
    practice: '',
    status: 'verified'
  });
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'map'

  useEffect(() => {
    fetchFarmers();
  }, [filters]);

  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.location) params.append('location', filters.location);
      if (filters.crop) params.append('crop', filters.crop);
      if (filters.practice) params.append('practice', filters.practice);
      if (filters.status) params.append('status', filters.status);

      const response = await axios.get(`/api/farmers?${params.toString()}`);
      setFarmers(response.data);
    } catch (error) {
      console.error('Error fetching farmers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const organicPractices = [
    'Composting',
    'Vermicomposting',
    'Crop Rotation',
    'Intercropping',
    'Natural Pest Control',
    'Organic Fertilizers',
    'Water Conservation',
    'Biodiversity',
    'No Chemical Pesticides',
    'No Chemical Fertilizers'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8">Find Organic Farmers</h1>

        {/* Filters */}
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-4 gap-4 md:gap-6">
            <div>
              <label className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Location
              </label>
              <input
                type="text"
                placeholder="City or State"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Crop Type
              </label>
              <input
                type="text"
                placeholder="e.g., Rice, Wheat"
                value={filters.crop}
                onChange={(e) => handleFilterChange('crop', e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                Organic Practice
              </label>
              <select
                value={filters.practice}
                onChange={(e) => handleFilterChange('practice', e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base md:text-lg font-semibold border-2 border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">All Practices</option>
                {organicPractices.map(practice => (
                  <option key={practice} value={practice}>{practice}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-lg md:text-xl font-bold text-gray-900 mb-3">
                View Mode
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('cards')}
                  className={`flex-1 px-4 py-3 md:py-4 rounded-md text-base md:text-lg font-bold ${
                    viewMode === 'cards'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Cards
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex-1 px-4 py-3 md:py-4 rounded-md text-base md:text-lg font-bold ${
                    viewMode === 'map'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  Map
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mx-auto"></div>
            <p className="mt-6 text-xl md:text-2xl font-bold text-gray-700">Loading farmers...</p>
          </div>
        ) : farmers.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <FaLeaf className="text-8xl text-gray-400 mx-auto mb-6" />
            <p className="text-2xl md:text-3xl font-bold text-gray-700">No farmers found matching your criteria</p>
            <p className="text-lg md:text-xl font-semibold text-gray-600 mt-4">Try adjusting your filters</p>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmers.map((farmer) => (
              <FarmerCard key={farmer._id} farmer={farmer} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <p className="text-lg md:text-xl font-bold text-gray-700 mb-6">Map view coming soon. Showing {farmers.length} farmers in card view:</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {farmers.map((farmer) => (
                <FarmerCard key={farmer._id} farmer={farmer} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const FarmerCard = ({ farmer }) => {
  const user = farmer.userId || {};
  const verificationBadge = farmer.verificationStatus === 'verified' ? (
    <span className="inline-flex items-center px-3 py-2 rounded-full text-sm md:text-base font-bold bg-green-100 text-green-800">
      <FaCheckCircle className="mr-2 text-lg" />
      Verified
    </span>
  ) : (
    <span className="inline-flex items-center px-3 py-2 rounded-full text-sm md:text-base font-bold bg-yellow-100 text-yellow-800">
      <FaClock className="mr-2 text-lg" />
      Pending
    </span>
  );

  return (
    <Link
      to={`/farmer/${farmer._id}`}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
    >
      {farmer.images && farmer.images.length > 0 && (
        <div className="h-48 bg-gray-200 overflow-hidden">
          <img
            src={getImageUrl(farmer.images[0].url)}
            alt={farmer.farmName}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x200?text=Farm+Image';
            }}
          />
        </div>
      )}
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{farmer.farmName}</h3>
          {verificationBadge}
        </div>
        <div className="flex items-center text-gray-700 mb-4">
          <FaMapMarkerAlt className="mr-2 text-lg" />
          <span className="text-base md:text-lg font-bold">{farmer.location?.city}, {farmer.location?.state}</span>
        </div>
        {farmer.crops && farmer.crops.length > 0 && (
          <div className="mb-4">
            <p className="text-base md:text-lg font-bold text-gray-900 mb-2">Crops:</p>
            <div className="flex flex-wrap gap-2">
              {farmer.crops.slice(0, 3).map((crop, idx) => (
                <span key={idx} className="px-3 py-2 bg-primary-100 text-primary-700 rounded-lg text-base md:text-lg font-bold">
                  {crop}
                </span>
              ))}
              {farmer.crops.length > 3 && (
                <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-base font-bold">
                  +{farmer.crops.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
        {farmer.selling && farmer.selling.length > 0 && (
          <div className="mb-4">
            <p className="text-base md:text-lg font-bold text-green-700 mb-2">What They're Selling:</p>
            <div className="flex flex-wrap gap-2">
              {farmer.selling.slice(0, 3).map((item, idx) => (
                <span key={idx} className="px-3 py-2 bg-green-100 text-green-800 rounded-lg text-base md:text-lg font-bold">
                  {item}
                </span>
              ))}
              {farmer.selling.length > 3 && (
                <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-base font-bold">
                  +{farmer.selling.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
        {farmer.organicPractices && farmer.organicPractices.length > 0 && (
          <div className="mb-4">
            <p className="text-base md:text-lg font-bold text-gray-900 mb-2">Practices:</p>
            <div className="flex flex-wrap gap-2">
              {farmer.organicPractices.slice(0, 2).map((practice, idx) => (
                <span key={idx} className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm md:text-base font-bold">
                  {practice}
                </span>
              ))}
              {farmer.organicPractices.length > 2 && (
                <span className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-bold">
                  +{farmer.organicPractices.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}
        <div className="mt-4 pt-4 border-t-2 border-gray-300">
          <p className="text-base md:text-lg font-bold text-gray-700">
            Click to view full profile and contact information
          </p>
        </div>
      </div>
    </Link>
  );
};

export default FindFarmers;

