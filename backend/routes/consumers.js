import express from 'express';
import { authenticate, requireRole } from '../middleware/auth.js';
import Consumer from '../models/Consumer.js';
import Farmer from '../models/Farmer.js';

const router = express.Router();

// Add farmer to favorites
router.post('/favorites/:farmerId', authenticate, requireRole('consumer'), async (req, res) => {
  try {
    let consumer = await Consumer.findOne({ userId: req.user._id });
    
    if (!consumer) {
      consumer = await Consumer.create({ userId: req.user._id });
    }

    const farmerId = req.params.farmerId;
    
    if (!consumer.favoriteFarmers.includes(farmerId)) {
      consumer.favoriteFarmers.push(farmerId);
      await consumer.save();
    }

    res.json({ message: 'Farmer added to favorites' });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove farmer from favorites
router.delete('/favorites/:farmerId', authenticate, requireRole('consumer'), async (req, res) => {
  try {
    const consumer = await Consumer.findOne({ userId: req.user._id });
    
    if (!consumer) {
      return res.status(404).json({ message: 'Consumer profile not found' });
    }

    consumer.favoriteFarmers = consumer.favoriteFarmers.filter(
      id => id.toString() !== req.params.farmerId
    );
    await consumer.save();

    res.json({ message: 'Farmer removed from favorites' });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get favorites
router.get('/favorites', authenticate, requireRole('consumer'), async (req, res) => {
  try {
    const consumer = await Consumer.findOne({ userId: req.user._id })
      .populate({
        path: 'favoriteFarmers',
        populate: { path: 'userId', select: 'name email phone' }
      });
    
    if (!consumer) {
      return res.json({ favorites: [] });
    }

    res.json({ favorites: consumer.favoriteFarmers });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Track profile visit
router.post('/visited/:farmerId', authenticate, requireRole('consumer'), async (req, res) => {
  try {
    let consumer = await Consumer.findOne({ userId: req.user._id });
    
    if (!consumer) {
      consumer = await Consumer.create({ userId: req.user._id });
    }

    const farmerId = req.params.farmerId;
    const existingVisit = consumer.visitedProfiles.find(
      v => v.farmerId.toString() === farmerId
    );

    if (!existingVisit) {
      consumer.visitedProfiles.push({ farmerId });
      await consumer.save();
    }

    res.json({ message: 'Visit tracked' });
  } catch (error) {
    console.error('Track visit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get visited profiles
router.get('/visited', authenticate, requireRole('consumer'), async (req, res) => {
  try {
    const consumer = await Consumer.findOne({ userId: req.user._id })
      .populate({
        path: 'visitedProfiles.farmerId',
        populate: { path: 'userId', select: 'name email phone' }
      });
    
    if (!consumer) {
      return res.json({ visited: [] });
    }

    res.json({ visited: consumer.visitedProfiles });
  } catch (error) {
    console.error('Get visited error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;


