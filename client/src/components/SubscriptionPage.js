import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SUBSCRIPTION_PRICE } from '../config/subscription';
import './SubscriptionPage.css';

// Payment number - TODO: Update this with your actual InstaPay number
const PAYMENT_NUMBER = process.env.REACT_APP_PAYMENT_NUMBER || '0122 2710438';

const SubscriptionPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (user?.isActive) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="subscription-page">
      <div className="subscription-container">
        <button onClick={() => navigate('/books')} className="back-button">
          ← Back to Books
        </button>

        <div className="subscription-header">
          <h1>Subscribe to Badawai book hub</h1>
          <p className="subscription-subtitle">
            Get access to all premium e-books for just {SUBSCRIPTION_PRICE} EGP
          </p>
        </div>

        <div className="subscription-content">
          <div className="payment-instructions-card">
            <h2>Payment Instructions via InstaPay</h2>
            <div className="instructions-steps">
              <div className="instruction-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Send Payment via InstaPay</h3>
                  <p>
                    Send <strong>{SUBSCRIPTION_PRICE} EGP</strong> to InstaPay number:
                  </p>
                  <div className="payment-number">
                    <strong>{PAYMENT_NUMBER}</strong>
                  </div>
                </div>
              </div>

              <div className="instruction-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Important: Include in Payment Description</h3>
                  <p>When making the payment, you <strong>must</strong> include in the payment description/note:</p>
                  <div className="payment-note-box">
                    <p><strong>Your Email:</strong> {user?.email}</p>
                    <p><strong>Keyword:</strong> bookhub</p>
                  </div>
                  <p className="note-text">
                    ⚠️ This helps us identify your payment and activate your account. 
                    Make sure to include both your email and "bookhub" in the payment description.
                  </p>
                </div>
              </div>

              <div className="instruction-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Wait for Activation</h3>
                  <p>Once we verify your payment (by checking the description for your email and "bookhub"), we'll activate your account within 24 hours. You'll get access to all books!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-reminder">
          <h3>💡 Remember:</h3>
          <ul>
            <li>Include your email (<strong>{user?.email}</strong>) in the payment description</li>
            <li>Include the keyword "<strong>bookhub</strong>" in the payment description</li>
            <li>Send exactly <strong>{SUBSCRIPTION_PRICE} EGP</strong> to <strong>{PAYMENT_NUMBER}</strong></li>
            <li>Keep your payment reference number safe</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;

