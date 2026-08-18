# Expense Tracker

A full-stack personal finance application for tracking income and expenses, managing transactions, and visualizing financial data through analytics dashboards.

Built as a portfolio-ready full-stack project using **React, Node.js, Express.js, and MongoDB** with JWT-based authentication and a layered backend architecture.

---

## Features

### Authentication

* User registration and login
* JWT-based authentication
* Password hashing with bcrypt
* Protected API routes
* Protected frontend routes
* Session expiry handling with automatic redirect to login
* User profile management

### Transaction Management

* Create, read, update, and delete transactions
* Separate income and expense transaction types
* Dedicated income and expense categories
* Filter transactions by:

  * Type
  * Category
  * Date range
* Search transactions by title or description
* Pagination
* Sorting by date, amount, and creation date
* Delete confirmation

### Analytics Dashboard

* Total income
* Total expenses
* Current balance
* Monthly income vs. expense analysis
* Yearly income vs. expense summary
* Category-wise income and expense breakdown
* Income vs. expense comparison
* Recent transactions
* Year-based analytics filtering

Analytics calculations are performed on the backend using MongoDB aggregation pipelines, with only the required aggregated data returned to the frontend.

### User Experience

* Responsive design
* Mobile-friendly transaction cards
* Reusable UI components
* Loading states
* Error states
* Empty states
* Client-side form validation
* Server-side request validation
* Error boundary handling
* Protected and guest-only routes

---

## Tech Stack

| Layer          | Technologies                                             |
| -------------- | -------------------------------------------------------- |
| Frontend       | React, Vite, React Router, Axios, Recharts               |
| Backend        | Node.js, Express.js                                      |
| Database       | MongoDB, Mongoose                                        |
| Authentication | JWT, bcryptjs                                            |
| Security       | Helmet, CORS, express-rate-limit, express-mongo-sanitize |
| Validation     | express-validator                                        |
| Development    | npm, Git, GitHub                                         |

---

## Architecture

The project follows a modular full-stack architecture.

```text
Expense-Tracker/
│
├── backend/
│   └── src/
│       ├── config/             # Database and environment configuration
│       ├── constants/          # Application constants and categories
│       ├── controllers/        # HTTP request handlers
│       ├── middleware/         # Authentication, validation and error handling
│       ├── models/             # Mongoose database schemas
│       ├── routes/             # Express API routes
│       ├── services/           # Business logic and analytics
│       ├── utils/              # JWT, filters and helper functions
│       └── validators/         # Request validation rules
│
└── frontend/
    └── src/
        ├── components/         # Reusable UI and chart components
        ├── context/            # Authentication state management
        ├── pages/              # Route-level pages
        ├── services/           # API service functions
        ├── config/             # Frontend configuration
        └── utils/              # Constants and formatting utilities
```

### Backend Request Flow

```text
Route
  ↓
Validator
  ↓
Controller
  ↓
Service
  ↓
Model
  ↓
MongoDB
```

This separation keeps HTTP handling, validation, business logic, and database operations organized independently.

---

## Project Structure

### Backend

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   │
│   ├── constants/
│   │   ├── analytics.js
│   │   ├── categories.js
│   │   └── transaction.js
│   │
│   ├── controllers/
│   │   ├── analyticsController.js
│   │   ├── authController.js
│   │   └── transactionController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validate.js
│   │
│   ├── models/
│   │   ├── Transaction.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   └── transactionRoutes.js
│   │
│   ├── services/
│   │   ├── analyticsService.js
│   │   ├── authService.js
│   │   └── transactionService.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   ├── buildTransactionFilter.js
│   │   ├── categoryValidation.js
│   │   ├── helpers.js
│   │   └── jwt.js
│   │
│   └── validators/
│       ├── analyticsValidator.js
│       ├── authValidator.js
│       └── transactionValidator.js
│
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

### Frontend

```text
frontend/
├── src/
│   ├── components/
│   │   ├── analytics/
│   │   ├── auth/
│   │   ├── layout/
│   │   ├── transactions/
│   │   └── ui/
│   │
│   ├── config/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

Make sure the following are installed:

* Node.js 18 or higher
* npm
* MongoDB local installation **or** a MongoDB Atlas account
* Git

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yash-web267/expense-tracker.git
cd Expense-Tracker
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## Environment Configuration

Environment files containing secrets are intentionally excluded from Git.

The repository includes `.env.example` files that show the required variables.

### Backend

Navigate to the backend directory:

```bash
cd backend
```

Copy `.env.example` and create a `.env` file.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Then open `backend/.env` and configure the variables.

Example:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend

Navigate to the frontend directory:

```bash
cd ../frontend
```

Copy `.env.example`:

```powershell
Copy-Item .env.example .env
```

For local development, `VITE_API_URL` can remain empty if the Vite development proxy is configured.

Example:

```env
VITE_API_URL=
```

For production, set it to your deployed backend API URL:

```env
VITE_API_URL=https://your-api-domain.com/api
```

> **Never commit your actual `.env` files to GitHub.** They may contain database credentials and authentication secrets.

---

## MongoDB Configuration

The application supports both:

### Local MongoDB

Use a local MongoDB connection string:

```env
MONGODB_URI=mongodb://localhost:27017/expense-tracker
```

Make sure your MongoDB server is running before starting the backend.

### MongoDB Atlas

You can also use MongoDB Atlas for a managed cloud MongoDB deployment.

Set the Atlas connection string in:

```text
backend/.env
```

Example:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>
```

Do not commit this connection string to GitHub.

---

## Generate a Secure JWT Secret

A secure random JWT secret can be generated using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into:

```env
JWT_SECRET=your_generated_secret
```

---

## Running the Application

The application consists of two development servers.

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

Backend API:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Frontend:

```text
http://localhost:5173
```

During development, the Vite development server proxies API requests to the backend.

---

# API Documentation

All protected endpoints require authentication.

```http
Authorization: Bearer <token>
```

---

## Authentication API

Base URL:

```text
/api/auth
```

| Method | Endpoint    | Authentication | Description                    |
| ------ | ----------- | -------------- | ------------------------------ |
| POST   | `/register` | No             | Register a new user            |
| POST   | `/login`    | No             | Authenticate a user            |
| GET    | `/profile`  | Yes            | Get the current user's profile |

---

## Transaction API

Base URL:

```text
/api/transactions
```

| Method | Endpoint      | Authentication | Description                                    |
| ------ | ------------- | -------------- | ---------------------------------------------- |
| GET    | `/categories` | Yes            | Get available transaction categories           |
| GET    | `/summary`    | Yes            | Get income, expense and balance summary        |
| GET    | `/`           | Yes            | Get transactions with filtering and pagination |
| POST   | `/`           | Yes            | Create a transaction                           |
| GET    | `/:id`        | Yes            | Get a single transaction                       |
| PUT    | `/:id`        | Yes            | Update a transaction                           |
| DELETE | `/:id`        | Yes            | Delete a transaction                           |

### Transaction Query Parameters

The transaction listing endpoint supports:

```text
type
category
search
startDate
endDate
page
limit
sortBy
sortOrder
```

Example:

```text
/api/transactions?type=expense&category=Food&page=1&limit=10
```

---

## Analytics API

Base URL:

```text
/api/analytics
```

| Method | Endpoint      | Authentication | Description                            |
| ------ | ------------- | -------------- | -------------------------------------- |
| GET    | `/dashboard`  | Yes            | Get complete dashboard analytics       |
| GET    | `/overview`   | Yes            | Get income, expense and balance totals |
| GET    | `/monthly`    | Yes            | Get monthly income and expense data    |
| GET    | `/yearly`     | Yes            | Get yearly income and expense data     |
| GET    | `/categories` | Yes            | Get category-wise breakdown            |
| GET    | `/recent`     | Yes            | Get recent transactions                |

### Analytics Parameters

Monthly analytics:

```text
/api/analytics/monthly?year=2026
```

Category analytics:

```text
/api/analytics/categories?type=expense
```

Recent transactions:

```text
/api/analytics/recent?limit=10
```

---

## Health Check API

| Method | Endpoint      | Authentication | Description                   |
| ------ | ------------- | -------------- | ----------------------------- |
| GET    | `/api/health` | No             | Check API and database status |

---

## API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email"
    }
  ]
}
```

---

# Security

The application includes several security and validation measures:

* JWT authentication
* Password hashing using bcrypt
* Protected API routes
* Protected frontend routes
* Helmet security headers
* CORS configuration
* API rate limiting
* MongoDB query sanitization
* Request validation using `express-validator`
* Environment-based configuration
* Centralized error handling

Sensitive environment variables such as database credentials and JWT secrets are excluded from version control.

---

# Screenshots

Screenshots can be added here to showcase the application.

### Dashboard

*Add dashboard screenshot here.*

### Transactions

*Add transactions page screenshot here.*

### Add / Edit Transaction

*Add transaction form screenshot here.*

### Authentication

*Add login/register screenshot here.*

### Mobile Responsive View

*Add mobile screenshot here.*

---

# Deployment

The application can be deployed using separate hosting services for the frontend, backend, and database.

## Backend Deployment

The backend can be deployed on platforms such as:

* Render
* Railway
* Fly.io
* VPS

Configure the following production environment variables:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=<your-production-mongodb-uri>
JWT_SECRET=<your-secure-production-secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=<your-frontend-url>
```

Start the backend using:

```bash
cd backend
npm start
```

---

## Frontend Deployment

Build the frontend:

```bash
cd frontend
npm run build
```

This generates the production build in:

```text
frontend/dist
```

The frontend can be deployed to platforms such as:

* Vercel
* Netlify
* Other static hosting platforms

Set:

```env
VITE_API_URL=<your-production-backend-api-url>
```

For example:

```env
VITE_API_URL=https://your-api-domain.com/api
```

If using client-side routing, configure the hosting platform to serve `index.html` for frontend routes.

---

## MongoDB Deployment

For production, MongoDB Atlas can be used as the managed database service.

Configure the production `MONGODB_URI` in the backend hosting environment rather than committing it to the repository.

---

# Production Checklist

Before deploying to production:

* [ ] Use a strong randomly generated `JWT_SECRET`
* [ ] Keep `.env` files out of Git
* [ ] Configure `MONGODB_URI`
* [ ] Set `NODE_ENV=production`
* [ ] Configure `CLIENT_URL`
* [ ] Configure `VITE_API_URL`
* [ ] Configure MongoDB Atlas network access
* [ ] Enable HTTPS
* [ ] Verify CORS configuration
* [ ] Test authentication and protected routes
* [ ] Test transaction CRUD operations
* [ ] Test analytics endpoints
* [ ] Test frontend routing after deployment

---

# Future Improvements

Possible future enhancements include:

* Budget management
* Recurring transactions
* Export transactions to CSV/PDF
* Advanced financial reports
* Custom categories
* Dark mode
* Email notifications
* Financial goals
* More advanced analytics

---

# License

This project is licensed under the MIT License.

---

## Author

**Yashi**

Built as a full-stack portfolio project demonstrating:

* React frontend development
* REST API development
* Node.js and Express.js
* MongoDB and Mongoose
* JWT authentication
* Backend architecture
* API validation and security
* Data aggregation and analytics
* Responsive UI development
