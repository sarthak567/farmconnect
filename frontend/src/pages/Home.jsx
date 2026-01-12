import { Link } from 'react-router-dom';
import { FaLeaf, FaUsers, FaHandshake, FaGraduationCap, FaExclamationTriangle, FaPhone } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="overflow-x-hidden pt-0">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-green-100 py-12 md:py-16 lg:py-20">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Connecting Real Organic Farmers with Conscious Consumers
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-700 mb-6 md:mb-8 max-w-6xl mx-auto leading-relaxed">
            FarmConnect exists to rebuild trust in food systems by connecting organic farmers 
            and consumers through transparency, education, and ethical technology — without commercial exploitation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/find-farmers"
              className="bg-primary-600 text-white px-8 sm:px-10 md:px-12 py-3 sm:py-4 md:py-5 rounded-lg text-lg sm:text-xl md:text-2xl font-semibold hover:bg-primary-700 transition shadow-lg"
            >
              Find Organic Farmers
            </Link>
            <Link
              to="/education"
              className="bg-white text-primary-600 px-8 sm:px-10 md:px-12 py-3 sm:py-4 md:py-5 rounded-lg text-lg sm:text-xl md:text-2xl font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-primary-600"
            >
              Learn About Organic Farming
            </Link>
          </div>
        </div>
      </section>

      {/* Key Messages */}
      <section className="py-8 md:py-12 lg:py-16 bg-white">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 md:p-8 lg:p-10 rounded-lg shadow-sm">
              <div className="flex items-center mb-4 md:mb-6">
                <FaExclamationTriangle className="text-yellow-600 text-3xl md:text-4xl mr-3 md:mr-4" />
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">Important Notice</h3>
              </div>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed">
                This platform does <strong>not sell products</strong> or charge subscriptions. 
                We exist only to connect farmers and consumers directly.
              </p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 md:p-8 lg:p-10 rounded-lg shadow-sm">
              <div className="flex items-center mb-4 md:mb-6">
                <FaPhone className="text-blue-600 text-3xl md:text-4xl mr-3 md:mr-4" />
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">Direct Connection</h3>
              </div>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed">
                All buying, selling, and pricing decisions happen directly between you and the farmer. 
                We facilitate connections, not transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 md:py-12 lg:py-16 bg-gray-50">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center text-gray-900 mb-8 md:mb-12">
            What You Can Do
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FaUsers className="text-5xl md:text-6xl lg:text-7xl text-primary-600 mx-auto mb-4 md:mb-6" />
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 md:mb-4">Discover Farmers</h3>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                Browse verified organic farmers in your area. See their practices, crops, and farming methods.
              </p>
            </div>
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <FaGraduationCap className="text-5xl md:text-6xl lg:text-7xl text-primary-600 mx-auto mb-4 md:mb-6" />
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 md:mb-4">Learn & Understand</h3>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                Understand how organic farming works - from soil health to natural pest control.
              </p>
            </div>
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-lg shadow-md hover:shadow-lg transition text-center sm:col-span-2 lg:col-span-1">
              <FaHandshake className="text-5xl md:text-6xl lg:text-7xl text-primary-600 mx-auto mb-4 md:mb-6" />
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 md:mb-4">Connect Directly</h3>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                Contact farmers directly via phone, email, or WhatsApp. Build relationships, ask questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Section */}
      <section className="py-8 md:py-12 lg:py-16 bg-white">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center text-gray-900 mb-8 md:mb-12">
            Why FarmConnect?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
            <div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 md:mb-8 text-gray-900">For Consumers</h3>
              <ul className="space-y-4 md:space-y-5 lg:space-y-6 text-gray-700">
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Discover real organic farmers in your area</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Understand how organic food is grown</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Connect directly without middlemen</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Build long-term trust in organic farming</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 md:mb-8 text-gray-900">For Farmers</h3>
              <ul className="space-y-4 md:space-y-5 lg:space-y-6 text-gray-700">
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Showcase your organic farming practices</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Gain visibility without paying fees</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Communicate directly with interested consumers</span>
                </li>
                <li className="flex items-start">
                  <FaLeaf className="text-primary-600 mt-2 mr-4 md:mr-5 flex-shrink-0 text-2xl md:text-3xl" />
                  <span className="text-lg md:text-xl lg:text-2xl leading-relaxed">Build credibility through transparency</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-8 md:py-12 lg:py-16 bg-primary-600 text-white">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl lg:text-3xl mb-6 md:mb-8 max-w-4xl mx-auto leading-relaxed">
            Join our community of organic farmers and conscious consumers
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/join-as-farmer"
              className="bg-white text-primary-600 px-10 sm:px-12 md:px-14 py-4 sm:py-5 md:py-6 rounded-lg text-xl sm:text-2xl md:text-3xl font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Join as Farmer
            </Link>
            <Link
              to="/register"
              className="bg-primary-700 text-white px-10 sm:px-12 md:px-14 py-4 sm:py-5 md:py-6 rounded-lg text-xl sm:text-2xl md:text-3xl font-semibold hover:bg-primary-800 transition border-2 border-white shadow-lg"
            >
              Register as Consumer
            </Link>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-8 md:py-12 bg-gray-900 text-white">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 text-center">
          <p className="text-xl md:text-2xl lg:text-3xl italic leading-relaxed max-w-6xl mx-auto">
            "FarmConnect exists to rebuild trust in food systems by connecting organic farmers 
            and consumers through transparency, education, and ethical technology — without commercial exploitation."
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;

