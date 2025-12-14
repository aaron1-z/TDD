import { useState, useEffect } from 'react';
import { sweetsAPI } from '../services/api';
import { Sweet, CreateSweetData } from '../types';
import SweetCard from '../components/SweetCard';
import '../styles/AdminPanel.css';

const AdminPanel = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [formData, setFormData] = useState<CreateSweetData>({
    name: '',
    category: '',
    price: 0,
    quantity: 0,
  });

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      setLoading(true);
      const response = await sweetsAPI.getAll();
      setSweets(response.data.sweets);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await sweetsAPI.create(formData);
      await loadSweets();
      resetForm();
      alert('Sweet created successfully!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create sweet');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSweet) return;

    try {
      await sweetsAPI.update(editingSweet.id, formData);
      await loadSweets();
      resetForm();
      alert('Sweet updated successfully!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update sweet');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return;

    try {
      await sweetsAPI.delete(id);
      await loadSweets();
      alert('Sweet deleted successfully!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete sweet');
    }
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
    });
    setShowForm(true);
  };

  const handlePurchase = async (id: number, quantity: number) => {
    try {
      await sweetsAPI.purchase(id, quantity);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Purchase failed');
    }
  };

  const handleRestock = async (id: number) => {
    const quantity = prompt('Enter quantity to restock:', '10');
    if (quantity && parseInt(quantity) > 0) {
      try {
        await sweetsAPI.restock(id, parseInt(quantity));
        await loadSweets();
        alert('Restock successful!');
      } catch (err: any) {
        alert(err.response?.data?.error || 'Restock failed');
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', category: '', price: 0, quantity: 0 });
    setEditingSweet(null);
    setShowForm(false);
  };

  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>

      <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
        {showForm ? 'Cancel' : 'Add New Sweet'}
      </button>

      {showForm && (
        <div className="admin-form">
          <h2>{editingSweet ? 'Edit Sweet' : 'Create New Sweet'}</h2>
          <form onSubmit={editingSweet ? handleUpdate : handleCreate}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                required
              />
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {editingSweet ? 'Update' : 'Create'}
            </button>
          </form>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading sweets...</div>
      ) : (
        <div className="sweets-grid">
          {sweets.map((sweet) => (
            <div key={sweet.id} className="admin-sweet-card">
              <SweetCard
                sweet={sweet}
                onPurchase={handlePurchase}
                isAdmin={true}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
              <button
                onClick={() => handleRestock(sweet.id)}
                className="btn btn-secondary btn-block"
              >
                Restock
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;

