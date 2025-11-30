import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="container">
        <div className="hero">
          <h1>Welcome to Our Clothing Store</h1>
          <p>Discover the latest fashion trends for Men, Women, and Kids</p>
          <Link to="/products" className="btn btn-primary">
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

