# 🚗 AutoDealer Pro - Production-Ready Auto Dealer Platform

A fully functional, production-ready auto dealer platform built from scratch. This platform is designed to be reusable for multiple clients with easy branding customization.

## ✨ Features

### User Features
- **Browse Vehicles**: Search and filter by make, model, year, price, mileage, vehicle type, location, fuel type, and transmission
- **Vehicle Details**: View comprehensive vehicle information including VIN, features, description, and photo gallery
- **Inquiry System**: Submit inquiries via form (no registration required)
- **User Accounts**: Optional registration to track inquiry history and save favorite vehicles
- **Favorites**: Save and manage favorite vehicles
- **Recently Viewed**: Track recently viewed vehicles

### Admin Panel Features
- **Dashboard**: Analytics overview with vehicle stats, inquiries, and views
- **Vehicle Management**: Full CRUD operations for vehicles
- **Inquiry Management**: View and manage all customer inquiries
- **Branding Customization**: Update dealer name, logo, colors, contact info
- **SEO Settings**: Configure meta title and description

### UI/UX Features
- **AutoTrader-Inspired Design**: Professional, modern interface
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Grid/List View Toggle**: Choose your preferred display mode
- **Advanced Filters**: Collapsible filter sidebar with multiple options
- **Sorting Options**: Sort by newest, price, year, mileage
- **Image Gallery**: Thumbnail navigation for vehicle photos
- **Payment Calculator**: Estimated monthly payment calculator on vehicle pages
- **Share Buttons**: WhatsApp, Facebook, Twitter sharing

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **Sequelize** ORM
- **JWT** authentication
- **Multer** for file uploads

### Frontend
- **React** with Vite
- **React Router** for navigation
- **Context API** for state management
- **CSS** with custom design system

## 📦 Project Structure

```
Auto_demo/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Auth middleware
│   │   ├── models/          # Sequelize models
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   ├── server.js        # Express server
│   │   └── seedData.js      # Sample vehicle data
│   └── package.json
├── frontend/
│   ├── userbrowser/
│   │   ├── src/
│   │   │   ├── components/  # Reusable components
│   │   │   ├── context/     # Auth context
│   │   │   ├── pages/      # Page components
│   │   │   ├── App.jsx     # Main app
│   │   │   └── index.css   # Global styles
│   │   └── package.json
│   └── adminsystem/
│       ├── src/
│       │   ├── App.jsx     # Admin app
│       │   └── index.css    # Admin styles
│       └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
DB_NAME=autodealer
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:5173
SEED_DATA=true
```

4. Start the server:
```bash
npm run dev
```

The server will:
- Create all database tables
- Create admin user (asaphis.org@gmail.com / admin123)
- Create demo user (demo@example.com / demo123)
- Seed sample vehicles (if SEED_DATA=true)

### Frontend Setup (User Website)

1. Navigate to frontend directory:
```bash
cd frontend/userbrowser
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5173

### Admin Panel Setup

1. Navigate to admin directory:
```bash
cd frontend/adminsystem
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5174
5. Login with: asaphis.org@gmail.com / admin123

## 📋 Admin Credentials

- **Email**: asaphis.org@gmail.com
- **Password**: admin123

## 📋 Demo User Credentials

- **Email**: demo@example.com
- **Password**: demo123

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register new admin

### Vehicles
- `GET /api/vehicles` - List vehicles (with filters)
- `GET /api/vehicles/:id` - Get vehicle details
- `POST /api/vehicles` - Create vehicle
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle
- `GET /api/vehicles/stats` - Get vehicle statistics

### Inquiries
- `POST /api/inquiries` - Submit inquiry
- `GET /api/inquiries` - List inquiries
- `GET /api/inquiries/stats` - Get inquiry statistics
- `PUT /api/inquiries/:id` - Update inquiry status

### Branding
- `GET /api/branding` - Get branding settings
- `PUT /api/branding` - Update branding settings

## 🎨 Branding Customization

The platform supports easy branding customization via the admin panel:

- **Primary Color**: Main brand color
- **Secondary Color**: Accent color
- **Dealer Name**: Display name
- **Logo**: Dealer logo URL
- **Contact Info**: Email, phone, address
- **SEO Settings**: Meta title and description

## 📱 Responsive Design

The platform is fully responsive across:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected admin routes
- Input validation

## 📊 Database Schema

### Models
- **Admin**: Admin users with authentication
- **User**: Registered users (optional)
- **Vehicle**: Vehicle listings with all details
- **Inquiry**: Customer inquiries
- **Branding**: Dealer branding settings
- **Favorite**: User's saved vehicles

## 🚀 Deployment

### Production Build

1. Backend:
```bash
cd backend
npm start
```

2. Frontend:
```bash
cd frontend/userbrowser
npm run build
```

3. Serve static files from Express

## 📄 License

MIT License - Free to use and modify.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or support, please open an issue on GitHub.

---

Built with ❤️ for auto dealers worldwide
