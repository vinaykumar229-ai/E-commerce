import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios, { API_URL } from '../utils/api';
import './Checkout.css';

const Checkout = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API_URL}/cart`);
      setCart(response.data);
      if (!response.data.items || response.data.items.length === 0) {
        navigate('/cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      const response = await axios.post(`${API_URL}/orders`);
      navigate(`/orders?success=true&orderId=${response.data._id}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Checkout failed');
    } finally {
      setProcessing(false);
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>
        <div className="checkout-content">
          <div className="checkout-items">
            <h2>Order Items</h2>
            {cart.items.map((item) => (
              <div key={item._id} className="checkout-item">
                <img src={item.product.imageUrl} alt={item.product.name} />
                <div className="checkout-item-info">
                  <h3>{item.product.name}</h3>
                  <p>Size: {item.size} | Quantity: {item.quantity}</p>
                  <p className="item-price">${item.product.price.toFixed(2)} each</p>
                </div>
                <p className="item-total">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span className="total-price">${calculateTotal().toFixed(2)}</span>
            </div>
            <p className="checkout-note">
              This is a mock checkout. No payment will be processed.
            </p>
            <button
              onClick={handleCheckout}
              className="btn btn-primary checkout-btn"
              disabled={processing}
            >
              {processing ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

