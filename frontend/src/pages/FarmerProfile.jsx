import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from '../config';
import {
  FaMapMarkerAlt,
  FaCheckCircle,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaLeaf,
  FaHeart,
  FaRegHeart
} from 'react-icons/fa';

const FarmerProfile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchFarmer();
    if (user && user.role === 'consumer') {
      checkFavorite();
      trackVisit();
    }
  }, [id, user]);

  const fetchFarmer = async () => {
    try {
      const response = await axios.get(`/api/farmers/${id}`);
      setFarmer(response.data);
    } catch (error) {
      console.error('Error fetching farmer:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const response = await axios.get('/api/consumers/favorites');
      const favorites = response.data.favorites || [];
      setIsFavorite(favorites.some(f => f._id === id));
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const trackVisit = async () => {
    try {
      await axios.post(`/api/consumers/visited/${id}`);
    } catch (error) {
      console.error('Error tracking visit:', error);
    }
  };

  const toggleFavorite = async () => {
    if (!user || user.role !== 'consumer') {
      return;
    }

    try {
      if (isFavorite) {
        await axios.delete(`/api/consumers/favorites/${id}`);
        setIsFavorite(false);
      } else {
        await axios.post(`/api/consumers/favorites/${id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Farmer not found</h2>
          <Link to="/find-farmers" className="text-primary-600 hover:text-primary-700">
            Browse all farmers →
          </Link>
        </div>
      </div>
    );
  }

  const userInfo = farmer.userId || {};
  const canContact = farmer.contactPreferences || {};

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center space-x-4 mb-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">{farmer.farmName}</h1>
                {farmer.verificationStatus === 'verified' ? (
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-base md:text-lg font-bold bg-green-100 text-green-800">
                    <FaCheckCircle className="mr-2 text-xl" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-base md:text-lg font-bold bg-yellow-100 text-yellow-800">
                    <FaClock className="mr-2 text-xl" />
                    Pending Verification
                  </span>
                )}
              </div>
              <div className="flex items-center text-gray-700 mb-4">
                <FaMapMarkerAlt className="mr-3 text-xl" />
                <span className="text-lg md:text-xl font-bold">
                  {farmer.location?.address && `${farmer.location.address}, `}
                  {farmer.location?.city}, {farmer.location?.state}, {farmer.location?.country}
                </span>
              </div>
            </div>
            {user && user.role === 'consumer' && (
              <button
                onClick={toggleFavorite}
                className="text-2xl text-red-500 hover:text-red-600 transition"
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
              </button>
            )}
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 md:p-6 mb-6 rounded-lg">
          <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
            <strong>Note:</strong> This website does not handle buying, selling, or pricing. 
            All transactions are made directly between you and the farmer.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            {farmer.images && farmer.images.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Farm Images</h2>
                <div className="grid grid-cols-2 gap-4">
                  {farmer.images.map((image, idx) => (
                    <div key={idx} className="relative h-48 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={getImageUrl(image.url)}
                        alt={image.caption || 'Farm image'}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Farm+Image';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Crops */}
            {farmer.crops && farmer.crops.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Crops Grown</h2>
                <div className="flex flex-wrap gap-3">
                  {farmer.crops.map((crop, idx) => (
                    <span key={idx} className="px-5 py-3 bg-primary-100 text-primary-700 rounded-lg text-lg md:text-xl font-bold">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* What They're Selling */}
            {farmer.selling && farmer.selling.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-green-500">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">What They're Selling</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {farmer.selling.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                      <FaLeaf className="text-green-600 flex-shrink-0 text-2xl" />
                      <span className="text-lg md:text-xl font-bold text-gray-900">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Organic Practices */}
            {farmer.organicPractices && farmer.organicPractices.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Organic Practices</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {farmer.organicPractices.map((practice, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <FaLeaf className="text-green-600 text-2xl" />
                      <span className="text-lg md:text-xl font-bold text-gray-900">{practice}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Soil Improvement Methods */}
            {farmer.soilImprovementMethods && farmer.soilImprovementMethods.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Soil Improvement Methods</h2>
                <ul className="list-disc list-inside space-y-3 text-lg md:text-xl font-bold text-gray-900">
                  {farmer.soilImprovementMethods.map((method, idx) => (
                    <li key={idx}>{method}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Pest Control Methods */}
            {farmer.pestControlMethods && farmer.pestControlMethods.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Natural Pest Control Techniques</h2>
                <ul className="list-disc list-inside space-y-3 text-lg md:text-xl font-bold text-gray-900">
                  {farmer.pestControlMethods.map((method, idx) => (
                    <li key={idx}>{method}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Description */}
            {farmer.description && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">About the Farm</h2>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-relaxed whitespace-pre-wrap">
                  {farmer.description}
                </p>
              </div>
            )}

            {/* Personal Journey */}
            {farmer.personalJourney && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Farmer's Journey</h2>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-relaxed whitespace-pre-wrap">
                  {farmer.personalJourney}
                </p>
              </div>
            )}

            {/* Challenges */}
            {farmer.challenges && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Challenges & Solutions</h2>
                <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-relaxed whitespace-pre-wrap">
                  {farmer.challenges}
                </p>
              </div>
            )}

            {/* Experience */}
            {farmer.yearsOfExperience && (
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Experience</h2>
                <p className="text-lg md:text-xl font-bold text-gray-900">
                  {farmer.yearsOfExperience} {farmer.yearsOfExperience === 1 ? 'year' : 'years'} of organic farming experience
                </p>
              </div>
            )}
          </div>

          {/* Sidebar - Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 sticky top-20">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Contact Farmer</h2>
              
              {canContact.showPhone && userInfo.phone && (
                <a
                  href={`tel:${userInfo.phone}`}
                  className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg mb-4 hover:bg-green-100 transition"
                >
                  <FaPhone className="text-green-600 text-2xl" />
                  <span className="text-lg md:text-xl font-bold text-gray-900">{userInfo.phone}</span>
                </a>
              )}

              {canContact.showEmail && userInfo.email && (
                <a
                  href={`mailto:${userInfo.email}`}
                  className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg mb-4 hover:bg-blue-100 transition"
                >
                  <FaEnvelope className="text-blue-600 text-2xl" />
                  <span className="text-lg md:text-xl font-bold text-gray-900">{userInfo.email}</span>
                </a>
              )}

              {canContact.showWhatsApp && userInfo.phone && (
                <a
                  href={`https://wa.me/${userInfo.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg mb-4 hover:bg-green-100 transition"
                >
                  <FaWhatsapp className="text-green-600 text-2xl" />
                  <span className="text-lg md:text-xl font-bold text-gray-900">WhatsApp</span>
                </a>
              )}

              {canContact.allowVisits && (
                <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                  <p className="text-base md:text-lg font-bold text-gray-900">
                    <strong>Farm visits allowed:</strong> Contact the farmer to arrange a visit.
                  </p>
                </div>
              )}

              {!canContact.showPhone && !canContact.showEmail && !canContact.showWhatsApp && (
                <p className="text-lg md:text-xl font-bold text-gray-700">
                  Contact information is not available. Please check back later.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerProfile;

