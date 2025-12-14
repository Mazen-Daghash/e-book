import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Your Digital Library
            <span className="hero-subtitle"> Anytime, Anywhere</span>
          </h1>
          <p className="hero-description">
            Discover a world of knowledge with our curated collection of premium e-books. 
            Access unlimited content, learn at your own pace, and transform your reading experience.
          </p>
          <div className="hero-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/books" className="btn btn-secondary">
                  Browse Books
                </Link>
              </>
            ) : (
              <Link to="/books" className="btn btn-primary">
                  Explore Books
              </Link>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <div className="book-stack">
            <div className="book book-1">📖</div>
            <div className="book book-2">📚</div>
            <div className="book book-3">📗</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Why Choose Us?</h2>
          <p>Everything you need for a seamless reading experience</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Access</h3>
            <p>Download and read your books on any device, anywhere, anytime. No hassle, just pure reading pleasure.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Delivery</h3>
            <p>Get instant access to all books after a simple payment process. Start reading immediately!</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>Safe and secure payment processing through InstaPay. Your transactions are protected.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Wide Collection</h3>
            <p>Explore our extensive library of carefully selected books across various genres and topics.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Quality Content</h3>
            <p>Every book is handpicked to ensure you get the best reading experience and valuable content.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Always Updated</h3>
            <p>Our collection grows regularly with new titles. There's always something fresh to discover.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Get started in three simple steps</p>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Sign Up</h3>
            <p>Create your free account in seconds. Just provide your name and email.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Subscribe</h3>
            <p>Subscribe once to get access to all books in our collection. Complete secure payment via InstaPay.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Start Reading</h3>
            <p>After admin activation, download your books and start your reading journey!</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Reading?</h2>
          <p>Join thousands of readers and expand your knowledge today</p>
          {!isAuthenticated ? (
            <Link to="/register" className="btn btn-primary btn-large">
              Create Account
            </Link>
          ) : (
            <Link to="/books" className="btn btn-primary btn-large">
              Browse Our Collection
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;

