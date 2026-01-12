import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
import authRoutes from './routes/auth.js';
import farmerRoutes from './routes/farmers.js';
import consumerRoutes from './routes/consumers.js';
import adminRoutes from './routes/admin.js';
import educationRoutes from './routes/education.js';

app.use('/api/auth', authRoutes);
app.use('/api/farmers', farmerRoutes);
app.use('/api/consumers', consumerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/education', educationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FarmConnect API is running' });
});

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmconnect';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    // Create default admin user if it doesn't exist
    createDefaultAdmin();
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n⚠️  Server will still start, but database features will not work.');
    console.log('💡 To fix:');
    console.log('   1. Install and start MongoDB locally, OR');
    console.log('   2. Use MongoDB Atlas (cloud) and update MONGODB_URI in backend/.env');
    console.log('   3. MongoDB download: https://www.mongodb.com/try/download/community\n');
  });

async function createDefaultAdmin() {
  try {
    const User = (await import('./models/User.js')).default;
    const bcrypt = (await import('bcryptjs')).default;
    
    const adminExists = await User.findOne({ email: 'admin@farmconnect.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        email: 'admin@farmconnect.com',
        password: hashedPassword,
        role: 'admin',
        name: 'Admin User'
      });
      console.log('Default admin user created: admin@farmconnect.com / admin123');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health\n`);
});

