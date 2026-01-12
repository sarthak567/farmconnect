import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaLeaf, FaSeedling, FaBug, FaTint, FaRecycle } from 'react-icons/fa';

const Education = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(null);
  const [farmerExamples, setFarmerExamples] = useState([]);

  useEffect(() => {
    fetchEducationContent();
  }, []);

  const fetchEducationContent = async () => {
    try {
      const response = await axios.get('/api/education');
      setSections(response.data.sections);
      setFarmerExamples(response.data.farmerExamples || []);
      if (response.data.sections.length > 0) {
        setActiveSection(response.data.sections[0].id);
      }
    } catch (error) {
      console.error('Error fetching education content:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (id) => {
    const icons = {
      'soil-health': FaSeedling,
      'composting': FaRecycle,
      'crop-rotation': FaLeaf,
      'pest-control': FaBug,
      'organic-fertilizers': FaSeedling,
      'water-conservation': FaTint
    };
    return icons[id] || FaLeaf;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const currentSection = sections.find(s => s.id === activeSection) || sections[0];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6">How Organic Farming Works</h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 max-w-4xl mx-auto">
            Learn about the principles and practices that make organic farming sustainable, 
            healthy, and environmentally friendly.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-5 md:p-6 sticky top-20">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Topics</h2>
              <nav className="space-y-3">
                {sections.map((section) => {
                  const Icon = getIcon(section.id);
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-5 py-4 rounded-lg transition flex items-center space-x-3 ${
                        activeSection === section.id
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="text-xl md:text-2xl" />
                      <span className="text-base md:text-lg font-bold">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {currentSection && (
              <div className="bg-white rounded-lg shadow-md p-8 md:p-10 lg:p-12">
                <div className="flex items-center space-x-4 mb-8">
                  {(() => {
                    const Icon = getIcon(currentSection.id);
                    return <Icon className="text-5xl md:text-6xl text-primary-600" />;
                  })()}
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">{currentSection.title}</h2>
                </div>
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-lg md:text-xl lg:text-2xl font-bold text-gray-900 leading-relaxed">
                    {currentSection.content}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Real Farmer Examples */}
        {farmerExamples && farmerExamples.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-8 md:p-10">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">Real Organic Farmers Using These Practices</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {farmerExamples.slice(0, 6).map((farmer) => (
                <div key={farmer._id} className="border-2 border-gray-300 rounded-lg p-5 md:p-6 hover:shadow-lg transition">
                  <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{farmer.farmName}</h4>
                  <p className="text-base md:text-lg font-bold text-gray-700 mb-3">
                    {farmer.location?.city}, {farmer.location?.state}
                  </p>
                  {farmer.crops && farmer.crops.length > 0 && (
                    <div className="mb-3">
                      <p className="text-base md:text-lg font-bold text-gray-900 mb-2">Crops:</p>
                      <div className="flex flex-wrap gap-2">
                        {farmer.crops.slice(0, 3).map((crop, idx) => (
                          <span key={idx} className="px-3 py-2 bg-primary-100 text-primary-700 rounded-lg text-sm md:text-base font-bold">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {farmer.organicPractices && farmer.organicPractices.length > 0 && (
                    <div>
                      <p className="text-base md:text-lg font-bold text-gray-900 mb-2">Practices:</p>
                      <div className="flex flex-wrap gap-2">
                        {farmer.organicPractices.slice(0, 2).map((practice, idx) => (
                          <span key={idx} className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm md:text-base font-bold">
                            {practice}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Resources */}
        <div className="mt-12 bg-primary-50 rounded-lg p-8 md:p-10">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">Why This Matters</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">For Your Health</h4>
              <p className="text-lg md:text-xl font-bold text-gray-800 leading-relaxed">
                Organic food is grown without harmful pesticides and chemicals, 
                reducing your exposure to toxins.
              </p>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">For the Environment</h4>
              <p className="text-lg md:text-xl font-bold text-gray-800 leading-relaxed">
                Organic farming practices protect soil, water, and biodiversity, 
                creating a healthier planet for future generations.
              </p>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">For Farmers</h4>
              <p className="text-lg md:text-xl font-bold text-gray-800 leading-relaxed">
                Organic methods build long-term soil fertility and reduce dependency 
                on expensive chemical inputs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;

