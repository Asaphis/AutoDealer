# Auto Dealer Platform

A production-ready auto dealer platform with user website and admin panel.

## Quick Start

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### Frontend (User Website)
```bash
cd frontend/userbrowser
npm install
npm run dev
```

### Admin Panel
```bash
cd frontend/adminsystem
npm install
npm run dev
```

## Project Structure

```
Auto_demo/
├── backend/           # Express API server
│   └── src/
│       ├── config/    # Database config
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── server.js
├── frontend/
│   ├── userbrowser/   # Customer website
│   └── adminsystem/   # Admin panel
└── README.md
```

## Tech Stack

- **Backend:** Express.js, PostgreSQL, Sequelize ORM, JWT Auth
- **Frontend:** React, Vite
- **Database:** PostgreSQL (Neon/Supabase recommended)

## Features

### User Website
- Browse vehicles with search & filters
- Vehicle detail pages with gallery
- Inquiry submission
- User registration & favorites

### Admin Panel
- Dashboard with analytics
- Vehicle management (CRUD)
- Inquiry management
- Branding customization

## Environment Variables

```env
DB_HOST=
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_PORT=5432
JWT_SECRET=
PORT=5000
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| GET | /api/vehicles | List vehicles |
| GET | /api/vehicles/:id | Vehicle details |
| POST | /api/vehicles | Add vehicle (auth) |
| PUT | /api/vehicles/:id | Update vehicle (auth) |
| DELETE | /api/vehicles/:id | Delete vehicle (auth) |
| POST | /api/inquiries | Submit inquiry |
| GET | /api/inquiries | List inquiries (auth) |

## Deployment

1. Set up PostgreSQL database
2. Configure environment variables
3. Run `npm run dev` for development
4. Build frontends for production: `npm run build`

## Notes

- Admin account created automatically on first run
- JWT authentication for protected routes
- Multi-currency support
- Responsive design for mobile & desktop
