import React, { useState } from 'react';

function GiftCard({ gift, onMarkPurchased, onDelete }) {
  const [showPurchaseInput, setShowPurchaseInput] = useState(false);
  const [purchaserName, setPurchaserName] = useState('');

  const priorityColors = {
    High: '#ff4444',
    Medium: '#ffbb33',
    Low: '#00C851'
  };

  const handlePurchase = () => {
    if (purchaserName.trim()) {
      onMarkPurchased(gift._id, purchaserName);
      setShowPurchaseInput(false);
      setPurchaserName('');
    } else {
      alert('Please enter your name');
    }
  };

  return (
    <div className={`gift-card ${gift.purchased ? 'purchased' : ''}`}>
      <div className="gift-image">
        <img src={gift.imageUrl} alt={gift.name} onError={(e) => {
          e.target.src = 'https://via.placeholder.com/200?text=No+Image';
        }} />
      </div>
      
      <div className="gift-content">
        <h3>{gift.name}</h3>
        <p className="description">{gift.description}</p>
        
        <div className="gift-meta">
          <span 
            className="priority-badge"
            style={{ backgroundColor: priorityColors[gift.priority] }}
          >
            {gift.priority} Priority
          </span>
          {gift.price && <span className="price">💰 ₹{gift.price}</span>}
        </div>

        {gift.purchased ? (
          <div className="purchased-badge">
            ✅ Purchased by {gift.purchasedBy || 'Someone'}
          </div>
        ) : (
          <div className="action-buttons">
            <button 
              className="purchase-btn"
              onClick={() => setShowPurchaseInput(!showPurchaseInput)}
            >
              🎯 Mark as Purchased
            </button>
            <button 
              className="delete-btn"
              onClick={() => onDelete(gift._id)}
            >
              🗑️ Delete
            </button>
          </div>
        )}

        {showPurchaseInput && !gift.purchased && (
          <div className="purchase-input">
            <input
              type="text"
              placeholder="Your name"
              value={purchaserName}
              onChange={(e) => setPurchaserName(e.target.value)}
            />
            <button onClick={handlePurchase}>Confirm Purchase</button>
            <button 
              className="cancel-btn"
              onClick={() => setShowPurchaseInput(false)}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default GiftCard;