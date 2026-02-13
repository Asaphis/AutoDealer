# AutoDealer Pro - Production-Ready Auto Dealer Platform

A fully functional, production-ready auto dealer platform built from scratch. This platform is designed to be reusable for multiple clients with customizable branding.

## Features

### User Features
- Browse vehicles without authentication
- Advanced search and filters (Make, Model, Year, Price, Type, Location, etc.)
- View detailed vehicle information with photo galleries
- Submit inquiries via forms
- Responsive design for desktop and mobile

### Admin Features
- Secure admin authentication (JWT-based)
- Dashboard with analytics and statistics
- Complete vehicle CRUD operations
- Manage inquiries and lead tracking
- Customize branding (colors, logo, dealer info)
- Multi-currency support

### Technical Features
- RESTful API backend with Express.js
- PostgreSQL database with Sequelize ORM
- JWT authentication with role-based access
- React frontend with Vite
- Responsive modern UI
- SEO-friendly URLs

## Project Structure

```
Auto_demo/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/           # Database configuration
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Auth middleware
│   │   ├── models/          # Sequelize models
│   │   ├── routes/          # API routes
│   │   ├── seeds/           # Sample data
│   │   └── server.js        # Express server
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── userbrowser/         # Customer-facing website
│   │   ├── src/
│   │   │   ├── components/  # Reusable components
│   │   │   ├── pages/       # Page components
│   │   │   └── utils/       # API utilities
│   │   ├── index.html
│   │   └── package.json
│   │
│   └── adminsystem/         # Admin panel
│       ├── src/
│       │   └── App.jsx       # Admin app with routing
│       ├── index.html
│       └── package.json
│
└── README.md
```

## Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## Installation

### 1. Clone and Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# - DB_NAME=auto_dealer
# - DB_USER=postgres
# - DB_PASSWORD=your_password
# - JWT_SECRET=your_secret_key
```

### 2. Setup Database

Create the PostgreSQL database:
```sql
CREATE DATABASE auto_dealer;
```

### 3. Run Backend

```bash
# Development mode (auto-syncs models)
npm run dev

# Or start production
npm start
```

### 4. Seed Sample Data

```bash
npm run seed
```

This will create:
- Default admin user: `admin@autodealer.com` / `admin123`
- 15+ sample vehicles across all types
- Sample inquiries
- Default branding settings

### 5. Setup Frontend (User Website)

```bash
cd frontend/userbrowser

# Install dependencies
npm install

# Start development server
npm run dev
```

Access at: http://localhost:5173

### 6. Setup Admin Panel

```bash
cd frontend/adminsystem

# Install dependencies
npm install

# Start development server
npm run dev
```

Access at: http://localhost:5174

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Vehicles
- `GET /api/vehicles` - List vehicles with filters
- `GET /api/vehicles/:id` - Get vehicle details
- `GET /api/vehicles/featured` - Get featured vehicles
- `GET /api/vehicles/stats` - Get vehicle statistics
- `POST /api/vehicles` - Create vehicle (auth required)
- `PUT /api/vehicles/:id` - Update vehicle (auth required)
- `DELETE /api/vehicles/:id` - Delete vehicle (auth required)

### Inquiries
- `POST /api/inquiries` - Submit inquiry (public)
- `GET /api/inquiries` - List inquiries (auth required)
- `GET /api/inquiries/stats` - Get inquiry statistics
- `PUT /api/inquiries/:id` - Update inquiry status (auth required)
- `DELETE /api/inquiries/:id` - Delete inquiry (auth required)

### Branding
- `GET /api/branding` - Get branding settings
- `PUT /api/branding` - Update branding (auth required)

## Default Admin Credentials

```
Email: admin@autodealer.com
Password: admin123
```

## Branding Customization

The platform supports full branding customization for multi-client deployment:

```json
{
  "dealerName": "Your Dealer Name",
  "primaryColor": "#2563eb",
  "secondaryColor": "#1e40af",
  "contactEmail": "sales@yourdealer.com",
  "contactPhone": "+1-800-555-0100",
  "currency": "USD"
}
```

## Multi-Currency Support

Supported currencies: USD, EUR, GBP

Prices are stored with currency code and displayed according to branding settings.

## Vehicle Types Supported

- Sedan
- SUV
- Truck
- Pickup
- Coupe
- Convertible
- Van
- Motorcycle
- Electric
- Heavy Vehicles

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Run database migrations instead of sync
3. Use process managers like PM2
4. Set proper `JWT_SECRET` and `DB_PASSWORD`

### Frontend
1. Build for production:
   ```bash
   cd frontend/userbrowser && npm run build
   cd ../adminsystem && npm run build
   ```
2. Serve static files via Nginx or similar
3. Configure proper CORS origins

### Database
1. Create proper database user with limited permissions
2. Enable SSL connections
3. Set up regular backups

## Security Considerations

- Passwords are hashed with bcrypt (12 rounds)
- JWT tokens expire in 7 days
- All admin routes require authentication
- Role-based access control (Super Admin, Admin, Manager)
- Input validation on all endpoints

## Mobile App Integration

The backend API is designed to support future mobile apps:
- RESTful architecture
- Token-based authentication
- Comprehensive vehicle data endpoints
- Lead/inquiry management

## License

MIT License - Free for commercial and personal use.

## Support

For issues and questions, please open a GitHub issue.
