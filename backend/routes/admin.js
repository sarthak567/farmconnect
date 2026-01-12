import express from 'express';
import { authenticate, requireRole } from '../middleware/auth.js';
import Farmer from '../models/Farmer.js';
import User from '../models/User.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(requireRole('admin'));

// Get all farmers (including pending)
router.get('/farmers', async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    
    if (status) {
      query.verificationStatus = status;
    }

    const farmers = await Farmer.find(query)
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(farmers);
  } catch (error) {
    console.error('Get farmers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify farmer
router.put('/farmers/:id/verify', async (req, res) => {
  try {
    const { status, notes } = req.body;
    
    if (!['pending', 'verified', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const farmer = await Farmer.findById(req.params.id);
    
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    farmer.verificationStatus = status;
    if (notes) {
      farmer.adminNotes = notes;
    }
    await farmer.save();

    res.json(farmer);
  } catch (error) {
    console.error('Verify farmer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete farmer
router.delete('/farmers/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndDelete(req.params.id);
    
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    res.json({ message: 'Farmer deleted successfully' });
  } catch (error) {
    console.error('Delete farmer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get platform stats
router.get('/stats', async (req, res) => {
  try {
    const totalFarmers = await Farmer.countDocuments();
    const verifiedFarmers = await Farmer.countDocuments({ verificationStatus: 'verified' });
    const pendingFarmers = await Farmer.countDocuments({ verificationStatus: 'pending' });
    const totalUsers = await User.countDocuments();
    const consumers = await User.countDocuments({ role: 'consumer' });
    const farmers = await User.countDocuments({ role: 'farmer' });

    res.json({
      totalFarmers,
      verifiedFarmers,
      pendingFarmers,
      totalUsers,
      consumers,
      farmers
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;


