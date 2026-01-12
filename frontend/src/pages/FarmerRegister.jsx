import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaLeaf, FaUpload, FaCheckCircle } from 'react-icons/fa';

const FarmerRegister = () => {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [exampleFarmers, setExampleFarmers] = useState([]);
  
  // If user is already logged in as farmer, redirect to dashboard
  // If logged in as consumer, they need to logout first
  const [step, setStep] = useState(() => {
    if (user && user.role === 'farmer') {
      navigate('/farmer-dashboard');
      return 1;
    }
    return user ? 2 : 1; // Step 1: Account, Step 2: Profile
  });

  useEffect(() => {
    // Fetch some example farmers for inspiration
    axios.get('/api/farmers?status=verified')
      .then(response => {
        setExampleFarmers(response.data.slice(0, 5));
      })
      .catch(error => {
        console.error('Error fetching examples:', error);
      });
  }, []);
  const [accountData, setAccountData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });
  const [profileData, setProfileData] = useState({
    farmName: '',
    location: {
      address: '',
      city: '',
      state: '',
      country: 'India'
    },
    crops: [],
    organicPractices: [],
    soilImprovementMethods: [],
    pestControlMethods: [],
    yearsOfExperience: '',
    description: '',
    personalJourney: '',
    challenges: '',
    selling: [],
    contactPreferences: {
      showPhone: true,
      showEmail: true,
      showWhatsApp: true,
      allowVisits: false
    }
  });
  const [newCrop, setNewCrop] = useState('');
  const [newSoilMethod, setNewSoilMethod] = useState('');
  const [newPestMethod, setNewPestMethod] = useState('');
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const organicPracticesOptions = [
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

  const handleAccountSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (accountData.password !== accountData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = await register({
      ...accountData,
      role: 'farmer'
    });

    if (result.success) {
      setStep(2);
    } else {
      setError(result.message || 'Registration failed');
    }
    setLoading(false);
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('data', JSON.stringify(profileData));
      
      images.forEach((file) => {
        formData.append('images', file);
      });

      await axios.post('/api/farmers', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate('/farmer-dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <FaLeaf className="text-5xl text-primary-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900">Join as Farmer</h2>
            <p className="mt-2 text-gray-600">Create your account to get started</p>
          </div>

          <div className="bg-white py-8 px-6 shadow-md rounded-lg">
            <form onSubmit={handleAccountSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={accountData.name}
                  onChange={(e) => setAccountData({ ...accountData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={accountData.email}
                  onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={accountData.phone}
                  onChange={(e) => setAccountData({ ...accountData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={accountData.password}
                  onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={accountData.confirmPassword}
                  onChange={(e) => setAccountData({ ...accountData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 disabled:opacity-50 transition"
              >
                {loading ? 'Creating account...' : 'Next: Create Profile'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Create Your Farm Profile</h2>
          <p className="mt-2 text-gray-600">Tell us about your organic farming practices</p>
        </div>

        <form onSubmit={handleProfileSubmit} className="bg-white py-8 px-6 shadow-md rounded-lg space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Farm Name *
            </label>
            <input
              type="text"
              required
              value={profileData.farmName}
              onChange={(e) => setProfileData({ ...profileData, farmName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                type="text"
                required
                value={profileData.location.city}
                onChange={(e) => setProfileData({
                  ...profileData,
                  location: { ...profileData.location, city: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <input
                type="text"
                required
                value={profileData.location.state}
                onChange={(e) => setProfileData({
                  ...profileData,
                  location: { ...profileData.location, state: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <textarea
              value={profileData.location.address}
              onChange={(e) => setProfileData({
                ...profileData,
                location: { ...profileData.location, address: e.target.value }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              rows="2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Crops Grown *
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newCrop}
                onChange={(e) => setNewCrop(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (newCrop.trim()) {
                      setProfileData({
                        ...profileData,
                        crops: [...profileData.crops, newCrop.trim()]
                      });
                      setNewCrop('');
                    }
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="Add crop and press Enter"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {profileData.crops.map((crop, idx) => (
                <span key={idx} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center">
                  {crop}
                  <button
                    type="button"
                    onClick={() => setProfileData({
                      ...profileData,
                      crops: profileData.crops.filter((_, i) => i !== idx)
                    })}
                    className="ml-2 text-primary-700 hover:text-primary-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Organic Practices *
            </label>
            <div className="grid md:grid-cols-2 gap-2">
              {organicPracticesOptions.map((practice) => (
                <label key={practice} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={profileData.organicPractices.includes(practice)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setProfileData({
                          ...profileData,
                          organicPractices: [...profileData.organicPractices, practice]
                        });
                      } else {
                        setProfileData({
                          ...profileData,
                          organicPractices: profileData.organicPractices.filter(p => p !== practice)
                        });
                      }
                    }}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{practice}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Soil Improvement Methods
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newSoilMethod}
                onChange={(e) => setNewSoilMethod(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (newSoilMethod.trim()) {
                      setProfileData({
                        ...profileData,
                        soilImprovementMethods: [...profileData.soilImprovementMethods, newSoilMethod.trim()]
                      });
                      setNewSoilMethod('');
                    }
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="Add method and press Enter"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {profileData.soilImprovementMethods.map((method, idx) => (
                <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center">
                  {method}
                  <button
                    type="button"
                    onClick={() => setProfileData({
                      ...profileData,
                      soilImprovementMethods: profileData.soilImprovementMethods.filter((_, i) => i !== idx)
                    })}
                    className="ml-2 text-green-700 hover:text-green-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Natural Pest Control Methods
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newPestMethod}
                onChange={(e) => setNewPestMethod(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (newPestMethod.trim()) {
                      setProfileData({
                        ...profileData,
                        pestControlMethods: [...profileData.pestControlMethods, newPestMethod.trim()]
                      });
                      setNewPestMethod('');
                    }
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="Add method and press Enter"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {profileData.pestControlMethods.map((method, idx) => (
                <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center">
                  {method}
                  <button
                    type="button"
                    onClick={() => setProfileData({
                      ...profileData,
                      pestControlMethods: profileData.pestControlMethods.filter((_, i) => i !== idx)
                    })}
                    className="ml-2 text-blue-700 hover:text-blue-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Years of Experience
            </label>
            <input
              type="number"
              min="0"
              value={profileData.yearsOfExperience}
              onChange={(e) => setProfileData({ ...profileData, yearsOfExperience: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What You're Selling (with prices)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newSellingItem}
                onChange={(e) => setNewSellingItem(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (newSellingItem.trim()) {
                      setProfileData({
                        ...profileData,
                        selling: [...profileData.selling, newSellingItem.trim()]
                      });
                      setNewSellingItem('');
                    }
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., Organic Tomatoes (₹80/kg)"
              />
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              {profileData.selling.map((item, idx) => (
                <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center">
                  {item}
                  <button
                    type="button"
                    onClick={() => setProfileData({
                      ...profileData,
                      selling: profileData.selling.filter((_, i) => i !== idx)
                    })}
                    className="ml-2 text-green-700 hover:text-green-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-500">Add items you're selling with prices (e.g., "Tomatoes (₹80/kg)")</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Farm Description
            </label>
            <textarea
              value={profileData.description}
              onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              rows="4"
              placeholder="Describe your farm, farming methods, and what makes it special..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Personal Journey
            </label>
            <textarea
              value={profileData.personalJourney}
              onChange={(e) => setProfileData({ ...profileData, personalJourney: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              rows="4"
              placeholder="Share your journey into organic farming..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Challenges & Solutions
            </label>
            <textarea
              value={profileData.challenges}
              onChange={(e) => setProfileData({ ...profileData, challenges: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              rows="4"
              placeholder="Share challenges you've faced and how you've overcome them..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Farm Images
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
            {images.length > 0 && (
              <p className="mt-2 text-sm text-gray-600">{images.length} image(s) selected</p>
            )}
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Preferences</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={profileData.contactPreferences.showPhone}
                  onChange={(e) => setProfileData({
                    ...profileData,
                    contactPreferences: {
                      ...profileData.contactPreferences,
                      showPhone: e.target.checked
                    }
                  })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">Show phone number</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={profileData.contactPreferences.showEmail}
                  onChange={(e) => setProfileData({
                    ...profileData,
                    contactPreferences: {
                      ...profileData.contactPreferences,
                      showEmail: e.target.checked
                    }
                  })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">Show email</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={profileData.contactPreferences.showWhatsApp}
                  onChange={(e) => setProfileData({
                    ...profileData,
                    contactPreferences: {
                      ...profileData.contactPreferences,
                      showWhatsApp: e.target.checked
                    }
                  })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">Show WhatsApp</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={profileData.contactPreferences.allowVisits}
                  onChange={(e) => setProfileData({
                    ...profileData,
                    contactPreferences: {
                      ...profileData.contactPreferences,
                      allowVisits: e.target.checked
                    }
                  })}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">Allow farm visits</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 disabled:opacity-50 transition font-semibold"
          >
            {loading ? 'Submitting...' : 'Submit Profile for Verification'}
          </button>
        </form>

        {/* Example Farmers Section */}
        {exampleFarmers.length > 0 && step === 2 && (
          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Inspired by Our Organic Farmers</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exampleFarmers.map((farmer) => (
                <div key={farmer._id} className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{farmer.farmName}</h4>
                    <FaCheckCircle className="text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {farmer.location?.city}, {farmer.location?.state}
                  </p>
                  {farmer.crops && farmer.crops.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs text-gray-500 mb-1">Growing:</p>
                      <div className="flex flex-wrap gap-1">
                        {farmer.crops.slice(0, 3).map((crop, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <Link
                    to={`/farmer/${farmer._id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View Profile →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerRegister;

