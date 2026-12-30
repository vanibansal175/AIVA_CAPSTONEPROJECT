# AIVA — AI-Powered Digital Commerce Assistant for Micro-Entrepreneurs, Artisans & Weavers

An AI-powered full-stack digital commerce platform designed to empower micro-entrepreneurs, traditional artisans, weavers, and small business owners by helping them establish, manage, and grow their craft studios online.

AIVA acts as a **virtual business assistant**, simplifying product cataloging, inventory management, seller verification, multilingual operations, and AI-guided business workflows.

---

## Problem Statement

Many artisans and micro-entrepreneurs have limited access to digital marketplaces due to language barriers, low digital literacy, lack of technical knowledge, and limited business management experience.

Although government initiatives provide financial assistance and opportunities through exhibitions and trade fairs, these opportunities are often temporary.

AIVA bridges this gap by giving artisans an accessible digital studio where they can manage their catalog, track stock, update their brand profile, receive AI-powered guidance, and reach customers year-round.

---

## Key Features

### 1. Seller Authentication & Session Management
- Email/password registration and sign-in with `bcryptjs` password hashing and HTTP-only JWT cookies (`aiva_token`).
- Google OAuth support (configurable via `.env`).
- Centralized `AuthContext` and `apiRequest` client for consistent session state and user-friendly error handling.

### 2. Seller Dashboard & Inventory Management
- Personalized seller dashboard with live metrics, low-stock alerts, starred products, and order status tracking.
- Full product catalog CRUD (create, edit, delete, stock adjustments, favorites/starring, and search/category filtering) persisted per seller in MongoDB.
- Cloudinary image upload integration for product and profile photography.

### 3. Multilingual Interface
- Site-wide language switcher persisted across Sign In, Sign Up, Dashboard, Products, and modals.

### 4. Seller Verification, Profile & Tech Support
- Editable artisan profile (artisan name, studio name, craft specialty, profile photo) synced across the app.
- Seller verification workflow with verified maker badge support.
- Built-in Seller Tech Support ticket submission.

### 5. AI-Powered Studio Tools
- **Ask AIVA**: Conversational AI studio assistant for product descriptions, pricing advice, social captions, and inventory tips.
- **AI Virtual Studio**: Studio photography & visual presentation workflow.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Tailwind CSS, Lucide Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT (HTTP-only cookies), bcryptjs, Google OAuth |
| Media Storage | Cloudinary, Multer |
| AI Integrations | Groq / Cloudflare Workers AI (configurable) |

---

## Project Structure

```text
AIVA_CAPSTONEPROJECT/
├── frontend/                     # React + Vite Seller Web App
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── context/              # AuthContext (shared user & session state)
│   │   ├── services/             # api.js (centralized fetch client), productApi.js
│   │   ├── pages/
│   │   │   ├── auth/             # SignIn.jsx, SignUp.jsx
│   │   │   ├── products/         # ProductCatalogPage.jsx
│   │   │   └── DashboardPage.jsx
│   │   ├── components/           # Navbar, MetricsSection, FulfillmentQueue, modals, products/
│   │   ├── utils/                # currency.js, uploadImage.js
│   │   └── translations.js       # Multilingual dictionary
│   └── vite.config.js
│
├── aiva-backend/                 # Express + MongoDB REST API
│   ├── middleware/               # auth.js (JWT verification)
│   ├── models/                   # User, Product, Order, CustomerInbox, Notification, SellerVerification, SupportTicket
│   ├── routes/                   # auth, dashboard, products, support, upload, verification, notifications, ai
│   └── server.js
│
├── package.json                  # Root helper scripts
├── .gitignore
└── README.md
```

---

## Environment Variables

Create `aiva-backend/.env` (never commit `.env` to GitHub):

```env
PORT=5001
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:3005

# Cloudinary (for profile & product image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional: Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Optional: AI Services
GROQ_API_KEY=your_groq_api_key
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas cluster (or local MongoDB instance)
- Cloudinary account (for image uploads)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/vanibansal175/AIVA_CAPSTONEPROJECT.git
cd AIVA_CAPSTONEPROJECT
```

2. Install dependencies for both backend and frontend:
```bash
npm install --prefix aiva-backend
npm install --prefix frontend
```

3. Configure `aiva-backend/.env` with your MongoDB URI, `JWT_SECRET`, and Cloudinary credentials.

4. Start both servers (in two separate terminals):
```bash
# Terminal 1 — Backend API (http://localhost:5001)
npm run dev:backend

# Terminal 2 — Frontend App (http://localhost:3005)
npm run dev:dashboard
```

---

## Future Scope

- Buyer-facing storefront and live checkout/order flow.
- Integration with government e-marketplaces and B2B wholesale buyers.
- Advanced sales analytics, demand forecasting, and automated rate limiting.
- Automated end-to-end and API test suites.

---

**Our Vision:** Making digital entrepreneurship accessible to everyone, regardless of their technical expertise or language background.
