import React, { useState } from 'react';

function AddGift({ onAddGift }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    priority: 'Medium',
    price: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.imageUrl) {
      alert('Name and Image URL are required!');
      return;
    }

    onAddGift({
      ...formData,
      price: formData.price ? parseFloat(formData.price) : undefined
    });

    // Reset form
    setFormData({
      name: '',
      description: '',
      imageUrl: '',
      priority: 'Medium',
      price: ''
    });
  };

  return (
    <div className="add-gift">
      <h2>➕ Add New Gift</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Gift Name *"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          type="url"
          name="imageUrl"
          placeholder="Image URL *"
          value={formData.imageUrl}
          onChange={handleChange}
          required
        />
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="High">🔴 High Priority</option>
          <option value="Medium">🟡 Medium Priority</option>
          <option value="Low">🟢 Low Priority</option>
        </select>
        <input
          type="number"
          name="price"
          placeholder="Price (optional)"
          value={formData.price}
          onChange={handleChange}
          step="0.01"
        />
        <button type="submit">Add to Wishlist</button>
      </form>
    </div>
  );
}

export default AddGift;