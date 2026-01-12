import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { authenticate, requireRole } from '../middleware/auth.js';
import Farmer from '../models/Farmer.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get all farmers (public)
router.get('/', async (req, res) => {
  try {
    const { location, crop, practice, status } = req.query;
    
    let query = {};
    
    if (location) {
      query['location.city'] = new RegExp(location, 'i');
    }
    
    if (crop) {
      query.crops = new RegExp(crop, 'i');
    }
    
    if (practice) {
      query.organicPractices = practice;
    }
    
    if (status) {
      query.verificationStatus = status;
    } else {
      // Only show verified farmers to public
      query.verificationStatus = 'verified';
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

// Get single farmer (public)
router.get('/:id', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id)
      .populate('userId', 'name email phone');
    
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    res.json(farmer);
  } catch (error) {
    console.error('Get farmer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create/Update farmer profile
router.post('/', authenticate, requireRole('farmer'), upload.array('images', 10), async (req, res) => {
  try {
    const farmerData = JSON.parse(req.body.data || '{}');
    
    // Handle uploaded images
    const images = req.files?.map(file => ({
      url: `/uploads/${file.filename}`,
      caption: file.originalname,
      type: 'farm'
    })) || [];

    farmerData.userId = req.user._id;
    farmerData.images = [...(farmerData.images || []), ...images];
    farmerData.verificationStatus = 'pending';
    farmerData.updatedAt = new Date();

    let farmer = await Farmer.findOne({ userId: req.user._id });
    
    if (farmer) {
      // Update existing
      Object.assign(farmer, farmerData);
      await farmer.save();
    } else {
      // Create new
      farmer = await Farmer.create(farmerData);
    }

    res.status(201).json(farmer);
  } catch (error) {
    console.error('Create farmer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update farmer profile
router.put('/:id', authenticate, requireRole('farmer'), upload.array('images', 10), async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    // Check ownership
    if (farmer.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const farmerData = JSON.parse(req.body.data || '{}');
    
    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        caption: file.originalname,
        type: farmerData.imageType || 'farm'
      }));
      farmerData.images = [...(farmer.images || []), ...newImages];
    }

    farmerData.updatedAt = new Date();
    Object.assign(farmer, farmerData);
    await farmer.save();

    res.json(farmer);
  } catch (error) {
    console.error('Update farmer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get farmer's own profile
router.get('/profile/me', authenticate, requireRole('farmer'), async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ userId: req.user._id })
      .populate('userId', 'name email phone');
    
    if (!farmer) {
      return res.status(404).json({ message: 'Profile not found. Please create your profile.' });
    }

    res.json(farmer);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;


