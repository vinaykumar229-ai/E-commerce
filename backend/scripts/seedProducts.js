const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Classic White T-Shirt',
    description: 'Comfortable cotton t-shirt perfect for everyday wear. Soft fabric and classic fit.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Denim Jacket',
    description: 'Stylish denim jacket with a modern fit. Perfect for layering in any season.',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Slim Fit Jeans',
    description: 'Classic blue jeans with a slim fit. Comfortable and durable for daily wear.',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Cotton Hoodie',
    description: 'Warm and cozy hoodie made from premium cotton. Perfect for casual outings.',
    price: 39.99,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Polo Shirt',
    description: 'Classic polo shirt with a modern twist. Great for both casual and semi-formal occasions.',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Cargo Pants',
    description: 'Functional cargo pants with multiple pockets. Comfortable and stylish.',
    price: 54.99,
    imageUrl: 'https://images.unsplash.com/photo-1624378515193-9e1b352f3c0a?w=500',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Summer Shorts',
    description: 'Lightweight shorts perfect for summer. Breathable fabric and comfortable fit.',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11b59e5b1c3e?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Leather Jacket',
    description: 'Premium leather jacket with a classic design. Timeless style and durability.',
    price: 129.99,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Floral Summer Dress',
    description: 'Beautiful floral print dress perfect for summer. Light and airy fabric.',
    price: 44.99,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Elegant Blouse',
    description: 'Stylish blouse with a sophisticated design. Perfect for office or evening wear.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Skinny Jeans',
    description: 'Classic skinny jeans with stretch fabric for comfort. Versatile and stylish.',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Winter Coat',
    description: 'Warm winter coat with a modern design. Perfect for cold weather protection.',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Casual T-Shirt',
    description: 'Comfortable and stylish t-shirt. Great for everyday casual wear.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Maxi Dress',
    description: 'Elegant maxi dress with a flowing design. Perfect for special occasions.',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Yoga Pants',
    description: 'Comfortable yoga pants with stretch fabric. Perfect for active wear or casual use.',
    price: 39.99,
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Kids T-Shirt',
    description: 'Colorful and fun t-shirt for kids. Made from soft, child-friendly fabric.',
    price: 14.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Jeans',
    description: 'Durable jeans designed for active kids. Comfortable and easy to move in.',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Hoodie',
    description: 'Warm and cozy hoodie for kids. Perfect for playtime and casual wear.',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Summer Dress',
    description: 'Cute summer dress for little ones. Light and comfortable for warm weather.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    category: 'Kids',
    sizes: ['S', 'M'],
  },
  {
    name: 'Kids Jacket',
    description: 'Stylish jacket for kids. Weather-resistant and comfortable.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Shorts',
    description: 'Comfortable shorts for active kids. Perfect for summer activities.',
    price: 16.99,
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11b59e5b1c3e?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Premium Wool Sweater',
    description: 'Luxurious wool sweater with a soft blend. Perfect for winter elegance.',
    price: 79.99,
    imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6a88c?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Athletic Joggers',
    description: 'Comfortable joggers with moisture-wicking fabric. Great for workouts.',
    price: 44.99,
    imageUrl: 'https://images.unsplash.com/photo-1624378515193-9e1b352f3c0a?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Casual Button-Up Shirt',
    description: 'Versatile button-up shirt for any occasion. Wrinkle-resistant fabric.',
    price: 39.99,
    imageUrl: 'https://images.unsplash.com/photo-1596662712790-c45ce9faf923?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Beach Shorts',
    description: 'Quick-dry beach shorts with vibrant colors. Perfect for summer getaways.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11b59e5b1c3e?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Performance Tank Top',
    description: 'Sleeveless tank top designed for active use. Breathable and lightweight.',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Vintage Baseball Cap',
    description: 'Classic baseball cap with vintage style. Adjustable fit for all head sizes.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1584695291409-f3b5801e2a8b?w=500',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Silk Evening Gown',
    description: 'Stunning silk gown perfect for special events. Elegant and sophisticated.',
    price: 149.99,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Casual Cardigan',
    description: 'Cozy cardigan perfect for layering. Soft fabric with a relaxed fit.',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6a88c?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Athletic Leggings',
    description: 'High-waist leggings with compression support. Perfect for workouts.',
    price: 54.99,
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Denim Shorts',
    description: 'Trendy denim shorts for casual looks. Perfect for summer styles.',
    price: 39.99,
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11b59e5b1c3e?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Striped Long Sleeve Shirt',
    description: 'Classic striped shirt for versatile styling. Comfortable cotton blend.',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500',
    category: 'Women',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Wide-Brim Sun Hat',
    description: 'Stylish sun hat with wide brim. Perfect for beach days and outdoor activities.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1584695291409-f3b5801e2a8b?w=500',
    category: 'Women',
    sizes: ['M', 'L', 'XL'],
  },
  {
    name: 'Kids Sweatshirt',
    description: 'Cozy sweatshirt for kids. Soft fabric perfect for cooler weather.',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6a88c?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Cargo Pants',
    description: 'Practical cargo pants with extra pockets. Perfect for outdoor adventures.',
    price: 34.99,
    imageUrl: 'https://images.unsplash.com/photo-1624378515193-9e1b352f3c0a?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Polo Shirt',
    description: 'Smart polo shirt for kids. Great for school or casual outings.',
    price: 22.99,
    imageUrl: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Winter Boots',
    description: 'Warm winter boots for kids. Waterproof and insulated for cold weather.',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Sports Shoes',
    description: 'Comfortable sports shoes designed for active kids. Durable and flexible.',
    price: 49.99,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Beach Shirt',
    description: 'Colorful beach shirt perfect for summer fun. UV protection included.',
    price: 17.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
  {
    name: 'Kids Thermal Leggings',
    description: 'Warm thermal leggings for winter. Soft and comfortable for active wear.',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

