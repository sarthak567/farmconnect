import mongoose from 'mongoose';

const farmerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  farmName: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    address: String,
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true,
      default: 'India'
    },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  crops: [{
    type: String,
    trim: true
  }],
  organicPractices: [{
    type: String,
    enum: [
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
    ]
  }],
  soilImprovementMethods: [{
    type: String,
    trim: true
  }],
  pestControlMethods: [{
    type: String,
    trim: true
  }],
  yearsOfExperience: {
    type: Number,
    min: 0
  },
  description: {
    type: String,
    trim: true
  },
  personalJourney: {
    type: String,
    trim: true
  },
  challenges: {
    type: String,
    trim: true
  },
  selling: [{
    type: String,
    trim: true
  }],
  images: [{
    url: String,
    caption: String,
    type: {
      type: String,
      enum: ['farm', 'crop', 'compost', 'other']
    }
  }],
  contactPreferences: {
    showPhone: {
      type: Boolean,
      default: true
    },
    showEmail: {
      type: Boolean,
      default: true
    },
    showWhatsApp: {
      type: Boolean,
      default: true
    },
    allowVisits: {
      type: Boolean,
      default: false
    }
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  verificationProof: [{
    url: String,
    description: String
  }],
  adminNotes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

farmerSchema.index({ 'location.city': 1, 'location.state': 1 });
farmerSchema.index({ crops: 1 });
farmerSchema.index({ verificationStatus: 1 });

export default mongoose.model('Farmer', farmerSchema);

