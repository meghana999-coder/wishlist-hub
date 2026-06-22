import React from 'react';
import GiftCard from './GiftCard';

function GiftList({ gifts, onMarkPurchased, onDelete }) {
  if (gifts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No gifts in wishlist yet!</h3>
        <p>Add your first gift above ✨</p>
      </div>
    );
  }

  return (
    <div className="gift-list">
      {gifts.map(gift => (
        <GiftCard
          key={gift._id}
          gift={gift}
          onMarkPurchased={onMarkPurchased}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default GiftList;