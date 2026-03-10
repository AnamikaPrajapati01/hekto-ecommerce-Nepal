# Anamika E-Commerce

Full-stack e-commerce application with React (Vite) frontend and Node.js/Express backend.

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env   # Edit .env with your MongoDB URI, JWT secret, Cloudinary keys
npm run dev
```

Backend runs at `http://localhost:5000`

### Frontend

```bash
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` (or next available port)

### Create Admin User

1. Register a new user via the app (Login page → Create account)
2. Run:
   ```bash
   cd backend
   node scripts/create-admin.js your@email.com
   ```
3. Log in with that user to access the Admin panel at `/admin`

## Features

- **User**: Register, login, profile, order history
- **Products**: Browse shop, product details, categories, search & filter
- **Cart & Checkout**: Add to cart, checkout, place orders
- **Admin**: Manage products, categories, banners, blogs, users, orders
- **Wishlist**: Save products for later
- **Image Upload**: Dynamic image upload for products, categories, banners, and blogs via Cloudinary

## Image Upload

All admin forms support image uploads:

### Products
- Navigate to `/admin/product/create` or edit an existing product
- Upload image via file input (stored on Cloudinary)
- Supports `.jpg`, `.png`, `.webp`, `.gif`

### Categories
- Navigate to `/admin/category/create` or edit
- Upload category image to display in "Top Categories" section

### Banners
- Navigate to `/admin/banner/create`
- Upload banner image for hero carousel

### Blogs
- Navigate to `/admin/blog/create`
- Upload blog post featured image

**Note**: All images are automatically uploaded to Cloudinary and URLs are stored in MongoDB.

## API Endpoints

### User
- `POST /api/v1/user/signup` - Register
- `POST /api/v1/user/login` - Login
- `GET /api/v1/user` - Get all users (admin)
- `GET /api/v1/user/:id` - Get user by ID
- `PATCH /api/v1/user/:id` - Update user

### Product
- `GET /api/v1/product` - List products
- `GET /api/v1/product/:id` - Product by ID
- `POST /api/v1/product` - Create product (admin, with image upload)
- `PATCH /api/v1/product/:id` - Update product (admin, with image upload)
- `DELETE /api/v1/product/:id` - Delete product (admin)

### Category
- `GET /api/v1/category` - List categories
- `POST /api/v1/category` - Create category (admin, with image upload)
- `PATCH /api/v1/category/:id` - Update category (admin, with image upload)
- `DELETE /api/v1/category/:id` - Delete category (admin)

### Banner
- `GET /api/v1/banner` - List banners
- `GET /api/v1/banner/:id` - Banner by ID
- `POST /api/v1/banner` - Create banner (admin, with image upload)
- `PATCH /api/v1/banner/:id` - Update banner (admin, with image upload)
- `DELETE /api/v1/banner/:id` - Delete banner (admin)

### Blog
- `GET /api/v1/blog` - List blogs
- `POST /api/v1/blog` - Create blog (admin, with image upload)

### Order
- `POST /api/v1/order` - Create order (auth required)
- `GET /api/v1/order/my-orders` - Get user's orders (auth required)
- `GET /api/v1/order/:id` - Get order by ID (auth required)
- `GET /api/v1/order` - Get all orders (admin)
- `PATCH /api/v1/order/:id/status` - Update order status (admin)
