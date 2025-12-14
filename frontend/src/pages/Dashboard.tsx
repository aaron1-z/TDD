import { useState, useEffect } from 'react';
import { sweetsAPI } from '../services/api';
import { Sweet } from '../types';
import SweetCard from '../components/SweetCard';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useState({
    name: '',
    category: '',
    minPrice: '',
    maxPrice: '',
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

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchParams.name) params.name = searchParams.name;
      if (searchParams.category) params.category = searchParams.category;
      if (searchParams.minPrice) params.minPrice = parseFloat(searchParams.minPrice);
      if (searchParams.maxPrice) params.maxPrice = parseFloat(searchParams.maxPrice);

      const response = await sweetsAPI.search(params);
      setSweets(response.data.sweets);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (id: number, quantity: number) => {
    try {
      await sweetsAPI.purchase(id, quantity);
      await loadSweets(); // Reload sweets after purchase
      alert('Purchase successful!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Purchase failed');
    }
  };

  return (
    <div className="dashboard">
      <h1>Sweet Shop</h1>
      
      <div className="search-section">
        <h2>Search & Filter</h2>
        <div className="search-form">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchParams.name}
            onChange={(e) => setSearchParams({ ...searchParams, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Category..."
            value={searchParams.category}
            onChange={(e) => setSearchParams({ ...searchParams, category: e.target.value })}
          />
          <input
            type="number"
            placeholder="Min price..."
            value={searchParams.minPrice}
            onChange={(e) => setSearchParams({ ...searchParams, minPrice: e.target.value })}
          />
          <input
            type="number"
            placeholder="Max price..."
            value={searchParams.maxPrice}
            onChange={(e) => setSearchParams({ ...searchParams, maxPrice: e.target.value })}
          />
          <button onClick={handleSearch} className="btn btn-primary">
            Search
          </button>
          <button onClick={loadSweets} className="btn btn-secondary">
            Clear
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading sweets...</div>
      ) : (
        <div className="sweets-grid">
          {sweets.length === 0 ? (
            <p>No sweets found</p>
          ) : (
            sweets.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} onPurchase={handlePurchase} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

