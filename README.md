# Expense Tracker

A full-stack personal finance application for tracking income and expenses, with analytics dashboards and secure user authentication. Built as a portfolio-ready MERN-style project using React, Node.js, Express, and MongoDB.

## Features

### Authentication
- User registration and login with JWT
- Password hashing with bcrypt (12 salt rounds)
- Protected API routes and frontend routes
- Session expiry handling with redirect to login

### Transaction Management
- Create, read, update, and delete transactions
- Income and expense types with dedicated category lists
- Filter by type, category, and date range
- Search transactions by title or description
- Pagination and sorting (date, amount, created date)

### Analytics Dashboard
- Total income, total expenses, and current balance
- Monthly income vs expense bar chart (filterable by year)
- Yearly income vs expense summary
- Category-wise spending and income pie charts
- Income vs expense comparison chart
- Recent transactions list

### User Experience
- Responsive layout with mobile-friendly transaction cards
- Loading, error, and empty states across all pages
- Form validation on client and server
- Delete confirmation modal

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite, React Router, Axios, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Security | Helmet, CORS, express-rate-limit, express-mongo-sanitize |
| Validation | express-validator |

---

## Architecture

```
Expense-Tracker/
├── backend/                    # REST API (MVC / layered)
│   └── src/
│       ├── config/             # Database & env validation
│       ├── constants/          # Categories, pagination defaults
│       ├── controllers/        # HTTP handlers
│       ├── middleware/         # Auth, validation, error handling
│       ├── models/             # Mongoose schemas
│       ├── routes/             # Express route definitions
│       ├── services/           # Business logic & aggregations
│       ├── utils/              # JWT, filters, helpers
│       └── validators/         # Request validation rules
│
└── frontend/                   # React SPA
    └── src/
        ├── components/         # Reusable UI, charts, layout
        ├── context/            # Auth state
        ├── pages/              # Route-level views
        ├── services/           # API calls (Axios)
        └── utils/              # Formatters, constants
```

**Request flow (backend):**
```
Route → Validator → Controller → Service → Model → MongoDB
```

**Analytics:** MongoDB aggregation pipelines compute totals, monthly/yearly breakdowns, and category summaries server-side — only aggregated results are sent to the client.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local instance or MongoDB Atlas)

### 1. Clone and install

```bash
git clone <repository-url>
cd Expense-Tracker

cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

**Backend** — copy and edit:
```bash
cd backend
cp .env.example .env
```

**Frontend** — copy and edit (optional for local dev):
```bash
cd frontend
cp .env.example .env
```

### 3. Start MongoDB

Ensure MongoDB is running locally, or update `MONGODB_URI` in `backend/.env` to your Atlas connection string.

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Run the application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/api/health

In development, the Vite dev server proxies `/api` requests to the backend automatically.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | No | `development` or `production` (default: development) |
| `PORT` | No | Server port (default: 5000) |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret key for JWT signing (min 32 characters) |
| `JWT_EXPIRES_IN` | No | Token expiry (default: `7d`) |
| `CLIENT_URL` | Yes in production | Frontend URL for CORS (e.g. `http://localhost:5173`) |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No | API base URL. Leave empty in dev to use Vite proxy. Set to backend URL in production (e.g. `https://api.example.com/api`) |

---

## API Overview

All protected endpoints require:
```
Authorization: Bearer <token>
```

### Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register a new user |
| POST | `/login` | No | Login and receive JWT |
| GET | `/profile` | Yes | Get current user profile |

### Transactions — `/api/transactions`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/categories` | Yes | List income/expense categories |
| GET | `/summary` | Yes | Income/expense totals and balance |
| GET | `/` | Yes | List transactions (filter, search, paginate, sort) |
| POST | `/` | Yes | Create a transaction |
| GET | `/:id` | Yes | Get a single transaction |
| PUT | `/:id` | Yes | Update a transaction |
| DELETE | `/:id` | Yes | Delete a transaction |

**List query params:** `type`, `category`, `search`, `startDate`, `endDate`, `page`, `limit`, `sortBy`, `sortOrder`

### Analytics — `/api/analytics`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/dashboard` | Yes | Full dashboard data in one request |
| GET | `/overview` | Yes | Total income, expenses, balance |
| GET | `/monthly` | Yes | Monthly breakdown (`?year=2026`) |
| GET | `/yearly` | Yes | Yearly breakdown |
| GET | `/categories` | Yes | Category breakdown (`?type=income\|expense`) |
| GET | `/recent` | Yes | Recent transactions (`?limit=10`) |

### Health — `/api/health`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | API and database status |

**Response format:**
```json
{
  "success": true,
  "message": "Optional message",
  "data": { }
}
```

**Error format:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [{ "field": "email", "message": "..." }]
}
```

---

## Screenshots

> Add screenshots of your running application here for portfolio presentation.

| Page | Description |
|------|-------------|
| Dashboard | Overview cards, charts, recent transactions |
| Transactions | Filterable transaction list with pagination |
| Add Transaction | Income/expense form with category selection |
| Login / Register | Authentication pages |

**Suggested screenshots to capture:**
1. Dashboard with analytics charts populated
2. Transactions list with filters applied
3. Add/Edit transaction form
4. Mobile responsive view

---

## Deployment

### Backend

1. Set production environment variables on your host (Render, Railway, Fly.io, VPS, etc.)
2. Ensure `NODE_ENV=production`, a strong `JWT_SECRET`, and `CLIENT_URL` pointing to your frontend
3. Start with:
   ```bash
   cd backend
   npm start
   ```

### Frontend

1. Set `VITE_API_URL` to your deployed backend URL (e.g. `https://your-api.onrender.com/api`)
2. Build and deploy static files:
   ```bash
   cd frontend
   npm run build
   ```
3. Deploy the `frontend/dist` folder to Netlify, Vercel, or any static host
4. Configure the static host to redirect all routes to `index.html` (SPA routing)

### MongoDB

Use [MongoDB Atlas](https://www.mongodb.com/atlas) for a free cloud database. Whitelist your server's IP and set `MONGODB_URI` accordingly.

### Production checklist

- [ ] Strong `JWT_SECRET` (32+ random characters)
- [ ] `CLIENT_URL` set to production frontend domain
- [ ] `VITE_API_URL` set to production backend URL
- [ ] MongoDB Atlas IP whitelist configured
- [ ] HTTPS enabled on both frontend and backend

---

## License

MIT
