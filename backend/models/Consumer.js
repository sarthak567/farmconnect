import mongoose from 'mongoose';

const consumerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  favoriteFarmers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer'
  }],
  visitedProfiles: [{
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Farmer'
    },
    visitedAt: {
      type: Date,
      default: Date.now
    }
  }],
  preferences: {
    preferredLocations: [String],
    preferredCrops: [String]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Consumer', consumerSchema);


