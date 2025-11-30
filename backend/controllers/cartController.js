const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getOrCreateCart = async (userId, sessionId) => {
  let cart = await Cart.findOne({
    $or: [{ user: userId }, { sessionId: sessionId }],
  }).populate('items.product');

  if (!cart) {
    cart = await Cart.create({
      user: userId || null,
      sessionId: userId ? null : sessionId,
      items: [],
    });
  }

  return cart;
};

const getCart = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : null;
    const sessionId = req.headers['x-session-id'] || null;

    const cart = await getOrCreateCart(userId, sessionId);
    await cart.populate('items.product');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, size, quantity } = req.body;

    if (!productId || !size || !quantity) {
      return res.status(400).json({ message: 'Please provide productId, size, and quantity' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (!product.sizes.includes(size)) {
      return res.status(400).json({ message: 'Invalid size for this product' });
    }

    const userId = req.user ? req.user._id : null;
    const sessionId = req.headers['x-session-id'] || `session_${Date.now()}`;

    let cart = await Cart.findOne({
      $or: [{ user: userId }, { sessionId: sessionId }],
    });

    if (!cart) {
      cart = await Cart.create({
        user: userId || null,
        sessionId: userId ? null : sessionId,
        items: [],
      });
    }

    // Check if item with same product and size already exists
    const existingItemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId && item.size === size
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, size, quantity });
    }

    await cart.save();
    await cart.populate('items.product');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const userId = req.user ? req.user._id : null;
    const sessionId = req.headers['x-session-id'] || null;

    const cart = await Cart.findOne({
      $or: [{ user: userId }, { sessionId: sessionId }],
    });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;

    const userId = req.user ? req.user._id : null;
    const sessionId = req.headers['x-session-id'] || null;

    const cart = await Cart.findOne({
      $or: [{ user: userId }, { sessionId: sessionId }],
    });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    await cart.save();
    await cart.populate('items.product');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };

