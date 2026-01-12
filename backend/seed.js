import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Farmer from './models/Farmer.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmconnect';

const dummyFarmers = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh@organicfarm.com',
    password: 'password123',
    phone: '+91 9876543210',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    farmName: 'Green Valley Organic Farm',
    farmLocation: {
      address: 'Village Road, Talegaon',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India'
    },
    crops: ['Tomatoes', 'Capsicum', 'Cucumber', 'Spinach', 'Carrots'],
    organicPractices: ['Composting', 'Vermicomposting', 'Crop Rotation', 'Natural Pest Control', 'No Chemical Pesticides'],
    soilImprovementMethods: ['Vermicompost application', 'Green manure crops', 'Crop residue incorporation'],
    pestControlMethods: ['Neem oil spray', 'Companion planting', 'Beneficial insects', 'Garlic-chili solution'],
    yearsOfExperience: 8,
    description: 'We grow fresh, organic vegetables using traditional methods combined with modern organic techniques. Our farm is certified organic and we focus on soil health and biodiversity.',
    personalJourney: 'Started organic farming 8 years ago after seeing the harmful effects of chemical farming. We wanted to provide healthy food to our community while protecting the environment.',
    challenges: 'Initial challenges included pest management and soil fertility. We overcame these by learning about natural pest control methods and building soil health through composting.',
    selling: ['Fresh Tomatoes (₹80/kg)', 'Organic Capsicum (₹120/kg)', 'Cucumber (₹60/kg)', 'Spinach (₹40/bunch)', 'Carrots (₹70/kg)']
  },
  {
    name: 'Priya Sharma',
    email: 'priya@naturalfarms.com',
    password: 'password123',
    phone: '+91 9876543211',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    farmName: 'Natural Harvest Farm',
    farmLocation: {
      address: 'Outer Ring Road, Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India'
    },
    crops: ['Rice', 'Wheat', 'Lentils', 'Millets', 'Quinoa'],
    organicPractices: ['Crop Rotation', 'Intercropping', 'Organic Fertilizers', 'Water Conservation', 'Biodiversity'],
    soilImprovementMethods: ['Legume rotation', 'Farmyard manure', 'Biofertilizers'],
    pestControlMethods: ['Trap crops', 'Biological control', 'Botanical extracts'],
    yearsOfExperience: 12,
    description: 'Specializing in organic grains and pulses. We practice sustainable agriculture and maintain soil health through crop rotation and organic inputs.',
    personalJourney: 'Family has been farming for generations. Switched to organic methods 12 years ago to preserve soil health and provide nutritious food.',
    challenges: 'Managing weeds without chemicals was challenging. We use mulching and manual weeding. Crop rotation helps maintain soil fertility naturally.',
    selling: ['Organic Rice (₹120/kg)', 'Wheat (₹35/kg)', 'Red Lentils (₹150/kg)', 'Finger Millet (₹80/kg)', 'Quinoa (₹400/kg)']
  },
  {
    name: 'Amit Patel',
    email: 'amit@freshorganic.com',
    password: 'password123',
    phone: '+91 9876543212',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    farmName: 'Fresh Organic Gardens',
    farmLocation: {
      address: 'Sarkhej Highway',
      city: 'Ahmedabad',
      state: 'Gujarat',
      country: 'India'
    },
    crops: ['Okra', 'Brinjal', 'Bottle Gourd', 'Ridge Gourd', 'Bitter Gourd'],
    organicPractices: ['Composting', 'Vermicomposting', 'Natural Pest Control', 'No Chemical Fertilizers', 'Water Conservation'],
    soilImprovementMethods: ['Compost application', 'Vermicompost', 'Crop rotation'],
    pestControlMethods: ['Neem-based solutions', 'Companion planting', 'Physical barriers'],
    yearsOfExperience: 6,
    description: 'Growing seasonal organic vegetables with focus on traditional varieties. We use only natural inputs and maintain ecological balance.',
    personalJourney: 'Started small with kitchen garden, expanded to full farm. Passionate about growing food without chemicals.',
    challenges: 'Learning organic methods took time. Attended workshops and learned from experienced farmers. Now we have healthy soil and good yields.',
    selling: ['Okra (₹90/kg)', 'Brinjal (₹70/kg)', 'Bottle Gourd (₹50/kg)', 'Ridge Gourd (₹60/kg)', 'Bitter Gourd (₹80/kg)']
  },
  {
    name: 'Sunita Devi',
    email: 'sunita@herbalfarm.com',
    password: 'password123',
    phone: '+91 9876543213',
    location: { city: 'Dehradun', state: 'Uttarakhand', country: 'India' },
    farmName: 'Mountain Herbs Organic Farm',
    farmLocation: {
      address: 'Mussoorie Road',
      city: 'Dehradun',
      state: 'Uttarakhand',
      country: 'India'
    },
    crops: ['Basil', 'Mint', 'Coriander', 'Fenugreek', 'Turmeric', 'Ginger'],
    organicPractices: ['Biodiversity', 'Composting', 'Natural Pest Control', 'Organic Fertilizers', 'Water Conservation'],
    soilImprovementMethods: ['Organic matter addition', 'Mulching', 'Cover crops'],
    pestControlMethods: ['Herbal sprays', 'Companion planting', 'Beneficial insects'],
    yearsOfExperience: 10,
    description: 'Growing organic herbs and spices in the foothills of Himalayas. Our products are known for their aroma and medicinal properties.',
    personalJourney: 'Started growing herbs for personal use, neighbors showed interest. Now we supply fresh organic herbs to local markets.',
    challenges: 'Herbs need specific conditions. We learned about microclimates and soil requirements. Now we grow diverse varieties successfully.',
    selling: ['Fresh Basil (₹200/kg)', 'Mint (₹150/kg)', 'Coriander (₹100/kg)', 'Fenugreek (₹120/kg)', 'Turmeric (₹300/kg)', 'Ginger (₹250/kg)']
  },
  {
    name: 'Vikram Singh',
    email: 'vikram@fruitgarden.com',
    password: 'password123',
    phone: '+91 9876543214',
    location: { city: 'Nashik', state: 'Maharashtra', country: 'India' },
    farmName: 'Sweet Orchard Organic',
    farmLocation: {
      address: 'Grape City, Nashik',
      city: 'Nashik',
      state: 'Maharashtra',
      country: 'India'
    },
    crops: ['Grapes', 'Pomegranate', 'Guava', 'Mango', 'Papaya'],
    organicPractices: ['Composting', 'Crop Rotation', 'Natural Pest Control', 'Biodiversity', 'No Chemical Pesticides'],
    soilImprovementMethods: ['Organic mulching', 'Compost application', 'Legume intercropping'],
    pestControlMethods: ['Biological control', 'Trap crops', 'Organic sprays'],
    yearsOfExperience: 15,
    description: 'Organic fruit orchard specializing in grapes and seasonal fruits. We use traditional methods with modern organic practices.',
    personalJourney: 'Family orchard converted to organic 15 years ago. Focus on quality and taste over quantity.',
    challenges: 'Fruit trees need long-term care. Building soil health took years but now trees are healthy and productive.',
    selling: ['Organic Grapes (₹150/kg)', 'Pomegranate (₹120/kg)', 'Guava (₹80/kg)', 'Mango (₹100/kg)', 'Papaya (₹60/kg)']
  },
  {
    name: 'Meera Reddy',
    email: 'meera@greenfields.com',
    password: 'password123',
    phone: '+91 9876543215',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    farmName: 'Green Fields Organic',
    farmLocation: {
      address: 'Outskirts, Secunderabad',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India'
    },
    crops: ['Chilies', 'Onions', 'Garlic', 'Tomatoes', 'Potatoes'],
    organicPractices: ['Vermicomposting', 'Crop Rotation', 'Intercropping', 'Natural Pest Control', 'Organic Fertilizers'],
    soilImprovementMethods: ['Vermicompost', 'Green manure', 'Crop residue management'],
    pestControlMethods: ['Neem oil', 'Companion plants', 'Biological methods'],
    yearsOfExperience: 7,
    description: 'Growing organic vegetables and spices. We focus on soil health and use only natural inputs.',
    personalJourney: 'Started after learning about benefits of organic food. Now passionate about sustainable farming.',
    challenges: 'Spices need careful handling. Learned proper harvesting and storage techniques.',
    selling: ['Red Chilies (₹200/kg)', 'Onions (₹40/kg)', 'Garlic (₹300/kg)', 'Tomatoes (₹80/kg)', 'Potatoes (₹50/kg)']
  },
  {
    name: 'Kiran Nair',
    email: 'kiran@coconutfarm.com',
    password: 'password123',
    phone: '+91 9876543216',
    location: { city: 'Kochi', state: 'Kerala', country: 'India' },
    farmName: 'Coconut Grove Organic',
    farmLocation: {
      address: 'Backwaters Area',
      city: 'Kochi',
      state: 'Kerala',
      country: 'India'
    },
    crops: ['Coconut', 'Banana', 'Pineapple', 'Black Pepper', 'Cardamom'],
    organicPractices: ['Biodiversity', 'Composting', 'Natural Pest Control', 'Water Conservation', 'No Chemical Fertilizers'],
    soilImprovementMethods: ['Coconut husk compost', 'Organic matter', 'Mulching'],
    pestControlMethods: ['Biological control', 'Organic sprays', 'Trap methods'],
    yearsOfExperience: 20,
    description: 'Traditional organic farming of coconut and spices. We maintain biodiversity and use only natural methods.',
    personalJourney: 'Family has been farming organically for generations. We preserve traditional knowledge.',
    challenges: 'Maintaining biodiversity while ensuring productivity. We use intercropping and natural methods.',
    selling: ['Organic Coconut (₹30/piece)', 'Banana (₹60/dozen)', 'Pineapple (₹80/piece)', 'Black Pepper (₹600/kg)', 'Cardamom (₹2000/kg)']
  },
  {
    name: 'Anjali Joshi',
    email: 'anjali@leafygreens.com',
    password: 'password123',
    phone: '+91 9876543217',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    farmName: 'Leafy Greens Organic',
    farmLocation: {
      address: 'Outer Delhi, Narela',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India'
    },
    crops: ['Lettuce', 'Kale', 'Arugula', 'Spinach', 'Mustard Greens'],
    organicPractices: ['Composting', 'Vermicomposting', 'Natural Pest Control', 'No Chemical Pesticides', 'Water Conservation'],
    soilImprovementMethods: ['Compost', 'Vermicompost', 'Organic matter'],
    pestControlMethods: ['Row covers', 'Companion planting', 'Organic sprays'],
    yearsOfExperience: 5,
    description: 'Specializing in organic leafy greens. We grow fresh, nutrient-rich greens using sustainable methods.',
    personalJourney: 'Started growing greens for health reasons. Now supply to restaurants and local markets.',
    challenges: 'Leafy greens need careful pest management. We use physical barriers and organic methods.',
    selling: ['Lettuce (₹150/kg)', 'Kale (₹200/kg)', 'Arugula (₹180/kg)', 'Spinach (₹80/kg)', 'Mustard Greens (₹100/kg)']
  },
  {
    name: 'Ramesh Iyer',
    email: 'ramesh@spicefarm.com',
    password: 'password123',
    phone: '+91 9876543218',
    location: { city: 'Coimbatore', state: 'Tamil Nadu', country: 'India' },
    farmName: 'Spice Garden Organic',
    farmLocation: {
      address: 'Pollachi Road',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    crops: ['Turmeric', 'Cumin', 'Fennel', 'Coriander Seeds', 'Fenugreek Seeds'],
    organicPractices: ['Crop Rotation', 'Composting', 'Natural Pest Control', 'Biodiversity', 'Organic Fertilizers'],
    soilImprovementMethods: ['Organic manure', 'Crop rotation', 'Green manure'],
    pestControlMethods: ['Botanical extracts', 'Biological control', 'Trap crops'],
    yearsOfExperience: 18,
    description: 'Growing organic spices using traditional methods. Our spices are known for their flavor and purity.',
    personalJourney: 'Learned spice farming from grandparents. Converted to certified organic 18 years ago.',
    challenges: 'Spice crops need specific conditions. We maintain soil health and use organic methods.',
    selling: ['Turmeric Powder (₹400/kg)', 'Cumin (₹500/kg)', 'Fennel (₹300/kg)', 'Coriander Seeds (₹200/kg)', 'Fenugreek Seeds (₹150/kg)']
  },
  {
    name: 'Lakshmi Menon',
    email: 'lakshmi@ricefarm.com',
    password: 'password123',
    phone: '+91 9876543219',
    location: { city: 'Thrissur', state: 'Kerala', country: 'India' },
    farmName: 'Paddy Fields Organic',
    farmLocation: {
      address: 'Rice Belt Area',
      city: 'Thrissur',
      state: 'Kerala',
      country: 'India'
    },
    crops: ['Basmati Rice', 'Red Rice', 'Brown Rice', 'Black Rice'],
    organicPractices: ['Crop Rotation', 'Organic Fertilizers', 'Water Conservation', 'Biodiversity', 'No Chemical Pesticides'],
    soilImprovementMethods: ['Green manure', 'Compost', 'Crop residue'],
    pestControlMethods: ['Duck farming', 'Biological control', 'Organic methods'],
    yearsOfExperience: 25,
    description: 'Organic rice farming using traditional methods. We grow diverse rice varieties and maintain paddy ecosystem.',
    personalJourney: 'Family tradition of rice farming. Switched to organic to preserve traditional varieties.',
    challenges: 'Rice needs water management. We use traditional water conservation methods.',
    selling: ['Basmati Rice (₹150/kg)', 'Red Rice (₹120/kg)', 'Brown Rice (₹100/kg)', 'Black Rice (₹200/kg)']
  },
  {
    name: 'Deepak Verma',
    email: 'deepak@veggiefarm.com',
    password: 'password123',
    phone: '+91 9876543220',
    location: { city: 'Lucknow', state: 'Uttar Pradesh', country: 'India' },
    farmName: 'Fresh Veggie Farm',
    farmLocation: {
      address: 'Outskirts, Lucknow',
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      country: 'India'
    },
    crops: ['Cauliflower', 'Cabbage', 'Broccoli', 'Peas', 'Beans'],
    organicPractices: ['Composting', 'Vermicomposting', 'Crop Rotation', 'Natural Pest Control', 'Intercropping'],
    soilImprovementMethods: ['Compost', 'Vermicompost', 'Crop rotation'],
    pestControlMethods: ['Neem oil', 'Companion plants', 'Organic sprays'],
    yearsOfExperience: 9,
    description: 'Growing organic vegetables year-round. We use sustainable methods and focus on soil health.',
    personalJourney: 'Started with small plot, expanded gradually. Passionate about organic farming.',
    challenges: 'Seasonal vegetables need planning. We use crop rotation and intercropping.',
    selling: ['Cauliflower (₹60/kg)', 'Cabbage (₹40/kg)', 'Broccoli (₹150/kg)', 'Peas (₹120/kg)', 'Beans (₹100/kg)']
  },
  {
    name: 'Sneha Desai',
    email: 'sneha@berryfarm.com',
    password: 'password123',
    phone: '+91 9876543221',
    location: { city: 'Ooty', state: 'Tamil Nadu', country: 'India' },
    farmName: 'Berry Hills Organic',
    farmLocation: {
      address: 'Hill Station Area',
      city: 'Ooty',
      state: 'Tamil Nadu',
      country: 'India'
    },
    crops: ['Strawberries', 'Blueberries', 'Raspberries', 'Blackberries'],
    organicPractices: ['Composting', 'Natural Pest Control', 'Biodiversity', 'Water Conservation', 'No Chemical Pesticides'],
    soilImprovementMethods: ['Organic compost', 'Mulching', 'Cover crops'],
    pestControlMethods: ['Netting', 'Biological control', 'Organic methods'],
    yearsOfExperience: 6,
    description: 'Organic berry farm in the hills. We grow premium berries using natural methods.',
    personalJourney: 'Started berry farming after research. Climate is perfect for organic berries.',
    challenges: 'Berries need careful handling. We use organic methods and proper harvesting.',
    selling: ['Strawberries (₹400/kg)', 'Blueberries (₹800/kg)', 'Raspberries (₹600/kg)', 'Blackberries (₹500/kg)']
  },
  {
    name: 'Arjun Malhotra',
    email: 'arjun@wheatfarm.com',
    password: 'password123',
    phone: '+91 9876543222',
    location: { city: 'Ludhiana', state: 'Punjab', country: 'India' },
    farmName: 'Golden Wheat Organic',
    farmLocation: {
      address: 'Agricultural Belt',
      city: 'Ludhiana',
      state: 'Punjab',
      country: 'India'
    },
    crops: ['Wheat', 'Barley', 'Mustard', 'Sunflower'],
    organicPractices: ['Crop Rotation', 'Organic Fertilizers', 'Water Conservation', 'Biodiversity', 'No Chemical Pesticides'],
    soilImprovementMethods: ['Green manure', 'Compost', 'Crop rotation'],
    pestControlMethods: ['Biological control', 'Trap crops', 'Organic methods'],
    yearsOfExperience: 14,
    description: 'Organic grain farming. We grow wheat and oilseeds using sustainable methods.',
    personalJourney: 'Converted from conventional to organic farming. Focus on soil health.',
    challenges: 'Grain farming needs large scale. We use crop rotation and organic inputs.',
    selling: ['Organic Wheat (₹35/kg)', 'Barley (₹40/kg)', 'Mustard Oil (₹200/liter)', 'Sunflower Seeds (₹150/kg)']
  },
  {
    name: 'Pooja Agarwal',
    email: 'pooja@mushroomfarm.com',
    password: 'password123',
    phone: '+91 9876543223',
    location: { city: 'Solan', state: 'Himachal Pradesh', country: 'India' },
    farmName: 'Mushroom Valley Organic',
    farmLocation: {
      address: 'Mushroom Capital',
      city: 'Solan',
      state: 'Himachal Pradesh',
      country: 'India'
    },
    crops: ['Button Mushrooms', 'Oyster Mushrooms', 'Shiitake', 'Portobello'],
    organicPractices: ['Composting', 'Natural Methods', 'No Chemical Pesticides', 'Biodiversity'],
    soilImprovementMethods: ['Organic substrate', 'Compost', 'Natural materials'],
    pestControlMethods: ['Clean environment', 'Natural methods', 'Proper ventilation'],
    yearsOfExperience: 8,
    description: 'Organic mushroom cultivation. We grow premium mushrooms using natural substrates.',
    personalJourney: 'Started mushroom farming as experiment. Now supply to restaurants and markets.',
    challenges: 'Mushrooms need controlled environment. We use organic substrates and natural methods.',
    selling: ['Button Mushrooms (₹200/kg)', 'Oyster Mushrooms (₹300/kg)', 'Shiitake (₹800/kg)', 'Portobello (₹400/kg)']
  },
  {
    name: 'Rohit Sharma',
    email: 'rohit@honeyfarm.com',
    password: 'password123',
    phone: '+91 9876543224',
    location: { city: 'Dehradun', state: 'Uttarakhand', country: 'India' },
    farmName: 'Mountain Honey Organic',
    farmLocation: {
      address: 'Forest Area',
      city: 'Dehradun',
      state: 'Uttarakhand',
      country: 'India'
    },
    crops: ['Wildflower Honey', 'Eucalyptus Honey', 'Multiflower Honey'],
    organicPractices: ['Biodiversity', 'Natural Methods', 'No Chemical Pesticides', 'Water Conservation'],
    soilImprovementMethods: ['Natural vegetation', 'Wildflowers', 'Organic practices'],
    pestControlMethods: ['Natural methods', 'Bee-friendly practices'],
    yearsOfExperience: 12,
    description: 'Organic beekeeping and honey production. We maintain natural hives and produce pure honey.',
    personalJourney: 'Started beekeeping to help with pollination. Now produce organic honey.',
    challenges: 'Maintaining healthy bee colonies. We use natural methods and avoid chemicals.',
    selling: ['Wildflower Honey (₹600/kg)', 'Eucalyptus Honey (₹700/kg)', 'Multiflower Honey (₹550/kg)']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing farmers (optional - comment out if you want to keep existing)
    // await Farmer.deleteMany({});
    // await User.deleteMany({ role: 'farmer' });

    for (const farmerData of dummyFarmers) {
      // Check if user exists
      let user = await User.findOne({ email: farmerData.email });
      
      if (!user) {
        // Create user
        const hashedPassword = await bcrypt.hash(farmerData.password, 10);
        user = await User.create({
          name: farmerData.name,
          email: farmerData.email,
          password: hashedPassword,
          role: 'farmer',
          phone: farmerData.phone,
          location: farmerData.location
        });
        console.log(`Created user: ${farmerData.name}`);
      }

      // Check if farmer profile exists
      let farmer = await Farmer.findOne({ userId: user._id });
      
      if (!farmer) {
        // Create farmer profile
        farmer = await Farmer.create({
          userId: user._id,
          farmName: farmerData.farmName,
          location: farmerData.farmLocation,
          crops: farmerData.crops,
          organicPractices: farmerData.organicPractices,
          soilImprovementMethods: farmerData.soilImprovementMethods,
          pestControlMethods: farmerData.pestControlMethods,
          yearsOfExperience: farmerData.yearsOfExperience,
          description: farmerData.description,
          personalJourney: farmerData.personalJourney,
          challenges: farmerData.challenges,
          selling: farmerData.selling || [],
          verificationStatus: 'verified',
          contactPreferences: {
            showPhone: true,
            showEmail: true,
            showWhatsApp: true,
            allowVisits: true
          }
        });
        console.log(`Created farmer profile: ${farmerData.farmName}`);
      } else {
        console.log(`Farmer profile already exists: ${farmerData.farmName}`);
      }
    }

    console.log('\n✅ Database seeded successfully!');
    console.log(`Created ${dummyFarmers.length} farmer profiles`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

