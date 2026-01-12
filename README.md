# FarmConnect - Complete Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd farm
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Setup Environment Variables**
   
   Create `backend/.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/farmconnect
   JWT_SECRET=your-secret-key-change-this-in-production
   NODE_ENV=development
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmconnect
   ```

5. **Start MongoDB**
   - Local: Start MongoDB service
   - Atlas: Already running in cloud

6. **Seed Database (Optional - Adds 15 Sample Farmers)**
   ```bash
   cd backend
   npm run seed
   ```

7. **Start Servers**
   
   **Option 1: Use the batch script (Windows)**
   ```bash
   start.bat
   ```
   
   **Option 2: Manual start**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

8. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📋 Default Accounts

### Admin Account
- Email: `admin@farmconnect.com`
- Password: `admin123`

### Sample Farmers (After Seeding)
- Email: `farmer1@farmconnect.com` to `farmer15@farmconnect.com`
- Password: `farmer1` to `farmer15` (e.g., `farmer1`, `farmer2`, etc.)

### Sample Consumers (After Seeding)
- Email: `consumer1@farmconnect.com` to `consumer5@farmconnect.com`
- Password: `consumer1` to `consumer5`

## 🎯 Features

### For Visitors
- Browse organic farmers
- View farmer profiles
- Read educational content
- View farmer stories

### For Consumers
- All visitor features
- Save favorite farmers
- Track visited profiles
- Direct contact with farmers

### For Farmers
- Create detailed farm profile
- Add crops and practices
- Upload farm images
- List what you're selling
- Get verified by admin

### For Admins
- Verify farmer profiles
- Manage all users
- View statistics
- Delete profiles

## 📁 Project Structure

```
farm/
├── backend/
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── uploads/         # Image uploads
│   ├── server.js        # Main server file
│   ├── seed.js          # Database seeding script
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/        # Page components
│   │   ├── context/      # Auth context
│   │   └── config.js     # Configuration
│   └── package.json
└── README.md
```

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📊 Database Seeding

The seed script creates:
- 1 Admin user
- 15 Verified farmers with complete profiles
- 5 Consumer users

Each farmer includes:
- Complete profile information
- Crops they grow
- What they're selling (with prices)
- Personal journey and challenges
- Organic practices
- Contact preferences

To seed:
```bash
cd backend
npm run seed
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Farmers
- `GET /api/farmers` - Get all farmers (filtered)
- `GET /api/farmers/:id` - Get single farmer
- `POST /api/farmers` - Create/update farmer profile (auth required)

### Consumers
- `GET /api/consumers/favorites` - Get favorites (auth required)
- `POST /api/consumers/favorites/:farmerId` - Add favorite (auth required)
- `DELETE /api/consumers/favorites/:farmerId` - Remove favorite (auth required)

### Admin
- `GET /api/admin/stats` - Get statistics (admin only)
- `GET /api/admin/farmers` - Get all farmers (admin only)
- `PUT /api/admin/farmers/:id/verify` - Verify farmer (admin only)
- `DELETE /api/admin/farmers/:id` - Delete farmer (admin only)

### Education
- `GET /api/education` - Get education content

## 🎨 Technology Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- Multer (File Uploads)
- Bcrypt (Password Hashing)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- Input validation

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop
- Tablet
- Mobile devices

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For Atlas, verify connection string

### Port Already in Use
- Change `PORT` in `backend/.env`
- Update Vite proxy in `frontend/vite.config.js`

### Images Not Loading
- Check `backend/uploads` directory exists
- Verify image paths in database
- Check CORS settings

## 📝 Notes

- This platform does NOT handle transactions
- All buying/selling is direct between users
- No payment processing
- No subscription fees
- Focus on transparency and connection

## 🚀 Deployment

### Backend
1. Set `NODE_ENV=production` in `.env`
2. Use a production MongoDB instance
3. Set secure `JWT_SECRET`
4. Deploy to Heroku, Railway, or similar

### Frontend
1. Build: `npm run build`
2. Deploy `dist/` folder to Vercel, Netlify, or similar
3. Update API base URL in `config.js`

## 📄 License

This project is for educational purposes.

## 🤝 Support

For issues or questions, check the code comments or create an issue.

---

**FarmConnect** - Connecting organic farmers and consumers through transparency, education, and ethical technology.


