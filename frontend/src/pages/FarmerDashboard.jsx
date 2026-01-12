import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaCheckCircle, FaClock, FaEdit, FaLeaf } from 'react-icons/fa';
import { getImageUrl } from '../config';

const FarmerDashboard = () => {
  const { user, fetchUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/farmers/profile/me');
      setProfile(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        setProfile(null);
      }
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

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FaLeaf className="text-6xl text-primary-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No Profile Found</h2>
          <p className="text-gray-600 mb-8">
            You haven't created your farm profile yet. Create one to start connecting with consumers.
          </p>
          <Link
            to="/join-as-farmer"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            Create Farm Profile
          </Link>
        </div>
      </div>
    );
  }

  const statusBadge = profile.verificationStatus === 'verified' ? (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
      <FaCheckCircle className="mr-1" />
      Verified
    </span>
  ) : profile.verificationStatus === 'rejected' ? (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
      Rejected
    </span>
  ) : (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
      <FaClock className="mr-1" />
      Pending Verification
    </span>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Farmer Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage your farm profile</p>
            </div>
            {statusBadge}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-semibold text-gray-900">{profile.farmName}</h2>
                <Link
                  to="/join-as-farmer"
                  className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                >
                  <FaEdit />
                  <span>Edit</span>
                </Link>
              </div>
              <p className="text-gray-600 mb-4">
                {profile.location?.city}, {profile.location?.state}
              </p>
              {profile.description && (
                <p className="text-gray-700 mb-4">{profile.description}</p>
              )}
            </div>

            {profile.crops && profile.crops.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Crops Grown</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.crops.map((crop, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {profile.organicPractices && profile.organicPractices.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Organic Practices</h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {profile.organicPractices.map((practice, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <FaLeaf className="text-green-600" />
                      <span className="text-gray-700">{practice}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile.images && profile.images.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Farm Images</h3>
                <div className="grid grid-cols-3 gap-4">
                  {profile.images.map((image, idx) => (
                    <div key={idx} className="relative h-32 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={getImageUrl(image.url)}
                        alt={image.caption || 'Farm image'}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/200?text=Image';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Status</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Verification Status</p>
                  {statusBadge}
                </div>
                {profile.adminNotes && (
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Admin Notes</p>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                      {profile.adminNotes}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600 mb-1">Profile Created</p>
                  <p className="text-sm text-gray-700">
                    {new Date(profile.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Link
                  to={`/farmer/${profile._id}`}
                  className="block w-full text-center bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition"
                >
                  View Public Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;

