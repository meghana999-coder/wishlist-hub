import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GiftList from './components/GiftList';
import AddGift from './components/AddGift';
import './App.css';

function App() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:5000/api/gifts';

  // Fetch all gifts
  const fetchGifts = async () => {
    try {
      const response = await axios.get(API_URL);
      setGifts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching gifts:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGifts();
  }, []);

  // Add new gift
  const addGift = async (giftData) => {
    try {
      const response = await axios.post(API_URL, giftData);
      setGifts([response.data, ...gifts]);
    } catch (error) {
      console.error('Error adding gift:', error);
    }
  };

  // Mark as purchased
  const markAsPurchased = async (id, purchasedBy) => {
    try {
      const response = await axios.put(`${API_URL}/${id}/purchase`, { purchasedBy });
      setGifts(gifts.map(gift => 
        gift._id === id ? response.data : gift
      ));
    } catch (error) {
      alert(error.response?.data?.error || 'Error marking as purchased');
    }
  };

  // Delete gift
  const deleteGift = async (id) => {
    if (window.confirm('Are you sure you want to delete this gift?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setGifts(gifts.filter(gift => gift._id !== id));
      } catch (error) {
        console.error('Error deleting gift:', error);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading gifts...</div>;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎁 Wish List Hub</h1>
        <p>Share your wishlist - others can mark items as purchased!</p>
      </header>

      <AddGift onAddGift={addGift} />
      
      <GiftList 
        gifts={gifts} 
        onMarkPurchased={markAsPurchased}
        onDelete={deleteGift}
      />
    </div>
  );
}

export default App;