import express from 'express';
import Farmer from '../models/Farmer.js';

const router = express.Router();

// Get education content
router.get('/', async (req, res) => {
  // Get some farmer examples for education
  const farmerExamples = await Farmer.find({ verificationStatus: 'verified' })
    .populate('userId', 'name')
    .limit(5)
    .select('farmName crops organicPractices location userId');

  const educationContent = {
    sections: [
      {
        id: 'soil-health',
        title: 'Soil Health Management',
        content: `Healthy soil is the foundation of organic farming. Organic farmers focus on building and maintaining soil fertility through natural methods.

Key Practices:
• Composting: Converting organic waste into nutrient-rich soil amendment
• Vermicomposting: Using earthworms to break down organic matter
• Cover crops: Planting crops that improve soil structure and nutrients
• Crop rotation: Alternating crops to prevent nutrient depletion
• No-till farming: Minimizing soil disturbance to preserve soil structure

Benefits:
✓ Improved soil structure and water retention
✓ Increased beneficial microorganisms
✓ Natural nutrient cycling
✓ Reduced erosion
✓ Better crop yields over time`
      },
      {
        id: 'composting',
        title: 'Compost and Vermicompost',
        content: `Composting is nature's way of recycling organic materials into rich soil.

Traditional Composting:
• Mixing green materials (kitchen scraps, grass) with brown materials (leaves, straw)
• Regular turning to provide oxygen
• Maintaining proper moisture and temperature
• Takes 2-6 months to mature

Vermicomposting:
• Uses specific earthworm species (red wigglers)
• Faster decomposition (1-3 months)
• Produces nutrient-rich castings
• Can be done in smaller spaces
• Excellent for home gardens and small farms

Both methods create:
✓ Nutrient-rich organic matter
✓ Improved soil structure
✓ Beneficial microorganisms
✓ Reduced waste going to landfills`
      },
      {
        id: 'crop-rotation',
        title: 'Crop Rotation and Intercropping',
        content: `Smart planting strategies help maintain soil health and reduce pest problems.

Crop Rotation:
• Planting different crops in the same area across seasons
• Prevents nutrient depletion
• Breaks pest and disease cycles
• Improves soil structure
• Example: Legumes (fix nitrogen) → Grains (use nitrogen) → Vegetables

Intercropping:
• Growing two or more crops together
• Maximizes space and resources
• Natural pest control (some plants repel pests)
• Better soil coverage
• Examples:
  - Corn + Beans (beans fix nitrogen for corn)
  - Tomatoes + Basil (basil repels tomato pests)
  - Carrots + Onions (onions repel carrot flies)

Benefits:
✓ Better resource utilization
✓ Natural pest management
✓ Improved yields
✓ Biodiversity support`
      },
      {
        id: 'pest-control',
        title: 'Natural Pest Control Methods',
        content: `Organic farmers use nature-friendly methods to manage pests without harmful chemicals.

Biological Control:
• Beneficial insects (ladybugs, praying mantises)
• Birds and bats for pest control
• Companion planting (plants that repel pests)

Physical Methods:
• Hand picking pests
• Traps and barriers
• Row covers
• Crop rotation to break pest cycles

Botanical Solutions:
• Neem oil (natural pesticide)
• Garlic and chili sprays
• Essential oils
• Soap solutions

Cultural Practices:
• Healthy soil = healthy plants = fewer pests
• Proper spacing and pruning
• Removing diseased plants
• Timing plantings to avoid pest seasons

Benefits:
✓ No harmful chemical residues
✓ Safe for beneficial insects
✓ Maintains ecosystem balance
✓ Protects human and environmental health`
      },
      {
        id: 'organic-fertilizers',
        title: 'Organic Fertilizers',
        content: `Organic fertilizers feed the soil, which in turn feeds the plants.

Types:
• Compost and vermicompost
• Manure (well-aged)
• Bone meal (phosphorus)
• Blood meal (nitrogen)
• Fish emulsion
• Green manures (cover crops)

How They Work:
• Release nutrients slowly
• Feed soil microorganisms
• Improve soil structure
• Build long-term fertility

vs. Chemical Fertilizers:
✓ No risk of over-fertilization
✓ No chemical runoff
✓ Better for soil health
✓ Sustainable long-term
✓ No harm to beneficial organisms`
      },
      {
        id: 'water-conservation',
        title: 'Water Conservation',
        content: `Organic farming practices naturally conserve water.

Methods:
• Mulching: Reduces evaporation, retains moisture
• Drip irrigation: Delivers water directly to roots
• Rainwater harvesting
• Contour farming: Prevents runoff
• Healthy soil: Better water retention

Benefits:
✓ Reduced water usage
✓ Less runoff and erosion
✓ Lower costs
✓ Better drought resistance
✓ Environmental sustainability`
      }
    ],
    farmerExamples: farmerExamples || []
  };

  res.json(educationContent);
});

export default router;

