# Brew & Bean - Premium Coffee Shop Website

A fully functional, production-ready coffee shop website with modern UI, online ordering, admin dashboard, and database integration.

## 🌐 Live Demo

**URL:** https://brew-and-bean-coffee.designarena.ai

## ✨ Features

### Customer Features
- **Beautiful Homepage** - Hero section, featured products, testimonials, newsletter
- **Full Menu System** - Browse products by category with search and filters
- **Product Details** - Detailed product pages with ingredients and reviews
- **Shopping Cart** - Add/remove items, quantity controls, coupon codes
- **Checkout** - Complete order flow with delivery and payment options
- **User Authentication** - Sign up, login, logout functionality
- **User Dashboard** - Order history and account management

### Admin Features
- **Dashboard Analytics** - Total orders, revenue, popular products
- **Product Management** - Add, edit, delete menu items
- **Order Management** - View and update order status
- **Protected Admin Panel** - Secure access for admin users

### Design Features
- Warm coffee color palette (amber, brown, cream)
- Modern café-style typography
- Smooth animations and transitions
- Fully responsive mobile design
- Steam animations on coffee elements

## 🛠 Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

### Backend / Database
- **Supabase** - PostgreSQL database
- **Vercel Serverless Functions** - API routes

### Deployment
- **Vercel** - Production hosting

## 📁 Project Structure

```
├── api/                    # Serverless API routes
│   ├── _supabase.js       # Shared Supabase client
│   ├── products.js        # Products CRUD
│   ├── orders.js          # Orders management
│   ├── reviews.js         # Reviews system
│   ├── coupons.js         # Coupon codes
│   ├── favorites.js       # User favorites
│   ├── stats.js           # Dashboard stats
│   └── auth/              # Authentication routes
│       ├── signup.js
│       ├── login.js
│       ├── signout.js
│       └── me.js
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Modal.tsx
│   │   └── SteamAnimation.tsx
│   ├── context/           # React context providers
│   │   ├── AuthContext.tsx
│   │   ├── CartContext.tsx
│   │   └── ToastContext.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useProducts.ts
│   │   ├── useOrders.ts
│   │   └── useReviews.ts
│   ├── pages/             # Page components
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Login.tsx
│   │   ├── Checkout.tsx
│   │   ├── Dashboard.tsx
│   │   └── Admin.tsx
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/
│   └── favicon.svg        # Coffee cup icon
└── index.html             # HTML template
```

## 🗄 Database Schema

### Tables

#### `products`
- `id` - Primary key
- `name` - Product name
- `description` - Product description
- `price` - Price (numeric)
- `category` - Category (Hot Coffee, Cold Coffee, Espresso, Desserts, Snacks)
- `image_url` - Product image
- `ingredients` - Ingredient list
- `rating` - Average rating
- `review_count` - Number of reviews
- `is_featured` - Featured product flag

#### `orders`
- `id` - Primary key
- `user_id` - User reference
- `customer_name` - Customer name
- `phone` - Phone number
- `address` - Delivery address
- `payment_method` - Payment type
- `total_price` - Order total
- `order_status` - Status (pending, confirmed, preparing, ready, delivered)
- `coupon_code` - Applied coupon
- `discount` - Discount percentage

#### `order_items`
- `id` - Primary key
- `order_id` - Order reference
- `product_id` - Product reference
- `quantity` - Item quantity
- `price` - Price at time of order

#### `reviews`
- `id` - Primary key
- `user_id` - User reference
- `product_id` - Product reference
- `rating` - Rating (1-5)
- `comment` - Review text
- `customer_name` - Reviewer name

#### `coupons`
- `id` - Primary key
- `code` - Coupon code
- `discount_percent` - Discount percentage
- `is_active` - Active flag

#### `favorites`
- `id` - Primary key
- `user_id` - User reference
- `product_id` - Product reference

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd brew-and-bean
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_DB_SCHEMA=your_schema
```

4. Start development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

## 🔐 Demo Credentials

### Admin Account
- **Email:** admin@brewandbean.com
- **Password:** admin123

### Coupon Codes
- `WELCOME10` - 10% off
- `BREW20` - 20% off
- `COFFEE15` - 15% off

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with featured products |
| Menu | `/menu` | Full product catalog with filters |
| Product Detail | `/product/:id` | Individual product page |
| About | `/about` | Company story and team |
| Contact | `/contact` | Contact form and info |
| Login | `/login` | Authentication page |
| Checkout | `/checkout` | Order completion |
| Dashboard | `/dashboard` | User order history |
| Admin | `/admin` | Admin management panel |

## 🎨 Design System

### Colors
- **Primary:** Amber (500-600)
- **Background:** Amber 950 (dark brown)
- **Text:** Amber 100-400
- **Accents:** Coffee gold

### Typography
- **Display:** Playfair Display (serif)
- **Body:** Inter (sans-serif)

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

Made with ☕ and ❤️ by Design Arena
