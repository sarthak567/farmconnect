import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaLeaf, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

const FarmerStories = () => {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await axios.get('/api/farmers?status=verified');
      // Show all verified farmers, prioritizing those with stories
      const farmersWithStories = response.data.filter(f => f.personalJourney || f.challenges);
      const farmersWithoutStories = response.data.filter(f => !f.personalJourney && !f.challenges);
      setFarmers([...farmersWithStories, ...farmersWithoutStories]);
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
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
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6">Farmer Stories</h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 max-w-4xl mx-auto">
            Real stories from organic farmers about their journey, challenges, and passion for sustainable farming.
          </p>
        </div>

        {farmers.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <FaLeaf className="text-8xl text-gray-400 mx-auto mb-6" />
            <p className="text-2xl md:text-3xl font-bold text-gray-700">No farmer stories available yet</p>
            <p className="text-lg md:text-xl font-bold text-gray-600 mt-4">Check back soon for inspiring stories from our farmers</p>
          </div>
        ) : (
          <div className="space-y-8 md:space-y-10">
            {farmers.map((farmer) => (
              <div key={farmer._id} className="bg-white rounded-lg shadow-md p-8 md:p-10 lg:p-12">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">{farmer.farmName}</h2>
                    <div className="flex items-center text-gray-700 mb-3">
                      <FaMapMarkerAlt className="mr-3 text-xl" />
                      <span className="text-lg md:text-xl font-bold">{farmer.location?.city}, {farmer.location?.state}</span>
                    </div>
                    {farmer.verificationStatus === 'verified' && (
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-base md:text-lg font-bold bg-green-100 text-green-800">
                        <FaCheckCircle className="mr-2 text-xl" />
                        Verified Farmer
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/farmer/${farmer._id}`}
                    className="text-primary-600 hover:text-primary-700 text-lg md:text-xl font-bold"
                  >
                    View Full Profile →
                  </Link>
                </div>

                {farmer.personalJourney && (
                  <div className="mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">My Journey</h3>
                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {farmer.personalJourney}
                    </p>
                  </div>
                )}

                {farmer.challenges && (
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Challenges & Solutions</h3>
                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {farmer.challenges}
                    </p>
                  </div>
                )}

                {farmer.crops && farmer.crops.length > 0 && (
                  <div className="mt-8 pt-8 border-t-2 border-gray-300">
                    <p className="text-lg md:text-xl font-bold text-gray-900 mb-4">Crops Grown:</p>
                    <div className="flex flex-wrap gap-3">
                      {farmer.crops.map((crop, idx) => (
                        <span key={idx} className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg text-base md:text-lg font-bold">
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerStories;

