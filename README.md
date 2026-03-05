# 🌟 Nebular Corona — Full-Stack E-Commerce Platform

A production-ready, full-stack e-commerce application built with **React**, **Node.js**, **MongoDB**, **Stripe**, and **Cloudinary**.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen) ![Stripe](https://img.shields.io/badge/Stripe-Payments-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-cyan)

---

## ✨ Features

### 🛒 User Features
- JWT authentication with refresh token rotation
- Product browsing with search, filters, sorting, pagination
- Product reviews & ratings
- Shopping cart (add, update quantity, remove)
- Wishlist
- Stripe checkout (test mode)
- Order history with status tracking
- Fully responsive (mobile-first)

### 🔐 Admin Features
- Dashboard with analytics charts (Recharts)
- Product CRUD with Cloudinary image uploads
- Order management with status updates
- User listing
- Role-based access control

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (access + refresh tokens), bcrypt |
| Payments | Stripe Checkout |
| Images | Cloudinary |
| Charts | Recharts |
| Icons | Lucide React |

---

## 📁 Project Structure

```
nebular-corona/
├── server/
│   ├── config/           # DB & Cloudinary config
│   ├── controllers/      # Route handlers (7 controllers)
│   ├── middleware/        # auth, error, upload
│   ├── models/           # User, Product, Order, Cart
│   ├── routes/           # RESTful API routes
│   ├── utils/            # Token generation
│   ├── server.js         # Express entry point
│   └── .env.example
├── client/
│   ├── src/
│   │   ├── api/          # Axios instance with interceptors
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth, Cart, Toast contexts
│   │   ├── layouts/      # Main & Admin layouts
│   │   ├── pages/        # Route pages + admin/
│   │   ├── App.jsx       # Router
│   │   └── index.css     # Tailwind + custom styles
│   ├── tailwind.config.js
│   └── vercel.json
├── README.md
└── INTERVIEW_QUESTIONS.md
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v18+ & npm
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Stripe** account ([dashboard.stripe.com](https://dashboard.stripe.com))
- **Cloudinary** account ([cloudinary.com](https://cloudinary.com))

### 1. Clone & Install

```bash
git clone https://github.com/your-username/nebular-corona.git
cd nebular-corona

# Backend
cd server
cp .env.example .env    # Edit with your credentials
npm install

# Frontend
cd ../client
cp .env.example .env    # Edit with your Stripe public key
npm install
```

### 3. Run Development Servers

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

### 4. Create an Admin User

Register a normal user, then manually update the role in MongoDB:

```js
// In MongoDB shell or Compass:
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```


## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register |
| POST | `/api/auth/login` | — | Login |
| POST | `/api/auth/refresh` | — | Refresh token |
| POST | `/api/auth/logout` | ✅ | Logout |
| GET | `/api/auth/me` | ✅ | Profile |
| GET | `/api/products` | — | List (paginated, filtered) |
| GET | `/api/products/:id` | — | Detail |
| POST | `/api/products` | 🔐 | Create (admin) |
| PUT | `/api/products/:id` | 🔐 | Update (admin) |
| DELETE | `/api/products/:id` | 🔐 | Delete (admin) |
| POST | `/api/products/:id/reviews` | ✅ | Add review |
| GET | `/api/cart` | ✅ | Get cart |
| POST | `/api/cart` | ✅ | Add to cart |
| PUT | `/api/cart/:productId` | ✅ | Update qty |
| DELETE | `/api/cart/:productId` | ✅ | Remove item |
| POST | `/api/orders` | ✅ | Create order |
| GET | `/api/orders/my` | ✅ | My orders |
| GET | `/api/orders` | 🔐 | All orders (admin) |
| PUT | `/api/orders/:id/status` | 🔐 | Update status (admin) |
| GET/POST | `/api/wishlist` | ✅ | Get/Toggle wishlist |
| GET | `/api/admin/stats` | 🔐 | Dashboard stats |
| GET | `/api/admin/users` | 🔐 | All users |
| POST | `/api/stripe/create-checkout-session` | ✅ | Stripe checkout |
| GET | `/api/stripe/verify/:sessionId` | ✅ | Verify payment |

✅ = Authenticated &nbsp; 🔐 = Admin only

---

## 🎨 How It Works

1. **Authentication**: JWT access tokens (15 min) + refresh tokens (7 days). The Axios interceptor automatically refreshes expired access tokens.
2. **Product Search**: MongoDB regex search on product names with category, price range, and rating filters.
3. **Cart**: Server-side cart persisted in MongoDB, synced via React context.
4. **Checkout**: Creates a Stripe Checkout Session, redirects to Stripe, then verifies payment and creates the order.
5. **Admin Dashboard**: MongoDB aggregation pipeline calculates total sales, monthly trends, and category distribution for Recharts.
6. **Image Upload**: Multer streams images directly to Cloudinary via `multer-storage-cloudinary`.

---

