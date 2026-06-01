"use client";

import { useState, useEffect, useRef } from 'react';
import Papa from 'papaparse';
import Link from 'next/link';

export default function AdminPage() {
  const [csvCars, setCsvCars] = useState([]); // parsed from CSV
  const [dbCars, setDbCars] = useState([]); // loaded from DB
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // Fetch cars on load
  const fetchCars = async () => {
    try {
      const res = await fetch('/api/admin/cars');
      const data = await res.json();
      if (res.ok && data.success) {
        setDbCars(data.cars);
      }
    } catch (err) {
      console.error('Failed to load cars', err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCars();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError('');
    setMessage('');
    
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: function (results) {
        if (results.errors.length > 0) {
          setError('Failed to parse some rows. Please check the CSV format.');
          console.error(results.errors);
        }
        
        const parsedCars = results.data.map(car => ({
          ...car,
          numericPriceMin: parseInt(car.numericPriceMin) || 0,
          numericPriceMax: parseInt(car.numericPriceMax) || 0,
          seats: parseInt(car.seats) || 5,
          fuelRange: parseInt(car.fuelRange) || 0
        }));

        setCsvCars(parsedCars);
      }
    });
  };

  const uploadToDatabase = async () => {
    if (csvCars.length === 0) {
      setError('No car data to upload. Please parse a CSV file first.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const res = await fetch('/api/admin/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cars: csvCars }),
      });

      const data = await res.json();
      
      if (res.ok && data.success) {
        setMessage(data.message);
        setCsvCars([]);
        if (fileInputRef.current) fileInputRef.current.value = '';
        fetchCars(); // Refresh the list
      } else {
        setError(data.error || 'Failed to upload cars');
      }
    } catch (err) {
      setError('Connection error while uploading to the database.');
    } finally {
      setLoading(false);
    }
  };

  const deleteCar = async (id) => {
    if (!confirm('Are you sure you want to delete this car?')) return;

    try {
      const res = await fetch(`/api/admin/cars/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        setMessage('Car deleted successfully');
        setDbCars(prev => prev.filter(c => c._id !== id));
      } else {
        setError(data.error || 'Failed to delete car');
      }
    } catch (err) {
      setError('Error deleting car.');
    }
  };

  return (
    <div className="app-container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <header className="app-header" style={{ marginBottom: '2rem' }}>
        <div className="logo-container">
          <div className="logo-icon">CD</div>
          <h1 className="logo-text">CarDekho<span>.admin</span></h1>
        </div>
        <Link href="/" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
          &larr; Back to Showroom
        </Link>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title">Inventory Management</h2>
        
        {message && (
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            ✅ {message}
          </div>
        )}

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            ❌ {error}
          </div>
        )}

        {/* Upload Section */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-color)', marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Bulk Upload CSV</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            Upload a CSV file to add new cars to your inventory.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload} 
              ref={fileInputRef}
              style={{ color: 'var(--text-primary)' }}
            />

            <button 
              onClick={uploadToDatabase}
              disabled={csvCars.length === 0 || loading}
              className="action-btn-primary"
              style={{ opacity: (csvCars.length === 0 || loading) ? 0.5 : 1 }}
            >
              {loading ? 'Processing...' : `Upload ${csvCars.length > 0 ? csvCars.length : ''} Cars`}
            </button>
          </div>
        </div>

        {/* Existing Inventory Section */}
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          Current Inventory ({dbCars.length})
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {dbCars.map((car) => (
            <div key={car._id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{car.brand} {car.name}</h4>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', flexGrow: 1 }}>
                <p><strong>Price:</strong> {car.price}</p>
                <p><strong>Type:</strong> {car.bodyType} • {car.fuelType}</p>
                <p><strong>Transmission:</strong> {car.transmission}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button 
                  onClick={() => alert('Edit feature coming soon!')}
                  style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', cursor: 'pointer' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => deleteCar(car._id)}
                  style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--error)', background: 'transparent', color: 'var(--error)', cursor: 'pointer', fontWeight: '600' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {dbCars.length === 0 && (
            <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', gridColumn: '1 / -1' }}>
              No cars found in the database.
            </div>
          )}
        </div>

      </main>
    </div>
  );
}
