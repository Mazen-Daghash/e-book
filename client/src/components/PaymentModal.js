import React, { useState } from 'react';
import { paymentsAPI } from '../utils/api';
import { SUBSCRIPTION_PRICE } from '../config/subscription';
import './PaymentModal.css';

// Payment number - You can update this directly here or set REACT_APP_PAYMENT_NUMBER in .env
// TODO: Replace 'YOUR_PHONE_NUMBER' with your actual phone/account number
const PAYMENT_NUMBER = process.env.REACT_APP_PAYMENT_NUMBER || 'YOUR_PHONE_NUMBER';

const PaymentModal = ({ isOpen, onClose, onSubmit, processing }) => {
  const [paymentReference, setPaymentReference] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!paymentReference.trim()) {
      setError('Please enter your payment reference number');
      return;
    }

    onSubmit(paymentReference.trim());
  };

  if (!isOpen) return null;

  return (
    <div className="payment-modal-overlay" onClick={onClose}>
      <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
        <button className="payment-modal-close" onClick={onClose}>×</button>
        <h2>Complete Subscription Payment</h2>
        <div className="payment-instructions">
          <h3>Payment Instructions:</h3>
          <ol>
            <li>Send <strong>${SUBSCRIPTION_PRICE}</strong> to: <strong>{PAYMENT_NUMBER}</strong></li>
            <li>After sending, you'll receive a payment reference number</li>
            <li>Enter that reference number below</li>
            <li>Wait for admin activation (usually within 24 hours)</li>
          </ol>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Payment Reference Number</label>
            <input
              type="text"
              value={paymentReference}
              onChange={(e) => setPaymentReference(e.target.value)}
              placeholder="Enter payment reference number"
              disabled={processing}
            />
            {error && <span className="error-text">{error}</span>}
          </div>
          <div className="payment-modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel" disabled={processing}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={processing}>
              {processing ? 'Submitting...' : 'Submit Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;

