# E-Commerce MERN Stack Application

A fully functional e-commerce web application for a clothing brand built with MongoDB, Express.js, React, and Node.js.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Product Management**: Browse clothing items with detailed information
- **Search & Filters**: Search by name/description, filter by category, size, and price range
- **Pagination**: Navigate through products with pagination
- **Shopping Cart**: Add items to cart (works even without login)
- **Checkout**: Complete orders with mock checkout process
- **Order Management**: View order history
- **Email Notifications**: Order confirmation emails using Nodemailer

## Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── scripts/
│   │   └── seedProducts.js
│   ├── utils/
│   │   └── emailService.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Products.js
    │   │   ├── ProductDetail.js
    │   │   ├── Cart.js
    │   │   ├── Checkout.js
    │   │   ├── Orders.js
    │   │   └── *.css
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory (copy from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Email configuration for Nodemailer
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@ecommerce.com
```

4. Update the `.env` file with your MongoDB connection string and email credentials.

5. Seed the database with products:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (with search, filters, pagination)
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders/my-orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)

## Usage

1. Start MongoDB (if running locally)
2. Start the backend server
3. Start the frontend development server
4. Open `http://localhost:3000` in your browser
5. Register a new account or login
6. Browse products, add to cart, and complete checkout

## Email Configuration

For order confirmation emails to work, you need to configure Nodemailer with your email provider. For Gmail:

1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in the `EMAIL_PASS` field in `.env`

## Notes

- The application uses session-based cart for non-logged-in users
- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- The checkout process is a mock (no real payment processing)
- Minimum 20 products are seeded in the database

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, Nodemailer
- **Frontend**: React, React Router, Axios
- **Database**: MongoDB

