import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from '../backend/config/db.js';
import errorHandler from '../backend/middleware/errorHandler.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/auth', require('../backend/routes/authRoutes'));
app.use('/api/products', require('../backend/routes/productRoutes'));
app.use('/api/cart', require('../backend/routes/cartRoutes'));
app.use('/api/orders', require('../backend/routes/orderRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Error handler
app.use(errorHandler);

export default app;
