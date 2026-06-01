"use client";

import { useEffect } from 'react';

export default function CarDetailsModal({ car, onClose, isLaymanMode }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!car) return null;

  // Layman Translations
  const getLaymanFuel = (fuel) => {
    if (!fuel) return 'N/A';
    switch (fuel.toLowerCase()) {
      case 'electric': return 'Electric (Eco-Friendly, No Fuel)';
      case 'cng': return 'CNG (Extremely Cheap to Run)';
      case 'petrol': return 'Petrol (Standard & Convenient)';
      case 'diesel': return 'Diesel (Good for long highway runs)';
      case 'hybrid': return 'Hybrid (Dual engine, saves fuel)';
      default: return fuel;
    }
  };

  const getLaymanTransmission = (trans) => {
    if (!trans) return 'N/A';
    const lower = trans.toLowerCase();
    if (lower.includes('automatic') || lower.includes('cvt') || lower.includes('amt') || lower.includes('dct') || lower.includes('torque converter')) {
      return 'Automatic (No Clutch pedal, very easy to drive in traffic)';
    }
    return 'Manual (Standard gear shifting with clutch)';
  };

  const getLaymanSafety = (safety) => {
    if (!safety) return 'N/A';
    if (safety.includes('5')) return 'Best Safe (5 Star rating - Highly Recommended for families)';
    if (safety.includes('4')) return 'Very Safe (4 Star rating - Good protection)';
    return 'Standard Safety';
  };

  const getLaymanMileage = (mileage, fuel) => {
    if (!mileage) return 'N/A';
    if (fuel.toLowerCase() === 'electric') return `${mileage} (Excellent range per charge)`;
    const m = parseFloat(mileage);
    if (isNaN(m)) return mileage;
    if (m >= 20) return `${mileage} (Super fuel saver)`;
    if (m >= 15) return `${mileage} (Good average mileage)`;
    return `${mileage} (High fuel consumption)`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-brand">{car.brand}</span>
            <h2>{car.name}</h2>
          </div>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          {car.imageUrl && (
            <div className="modal-car-image" style={{ width: '100%', height: '240px', overflow: 'hidden', borderRadius: '12px', marginBottom: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
              <img src={car.imageUrl} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
          <div className="modal-price-banner">
            <span className="price-label">Estimated Price</span>
            <span className="price-value">{car.price}</span>
          </div>

          <div className="spec-section">
            <h3>Technical Highlights</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Body Type</span>
                <span className="detail-value">{car.bodyType}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Fuel Option</span>
                <span className="detail-value">{isLaymanMode ? getLaymanFuel(car.fuelType) : car.fuelType}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Transmission</span>
                <span className="detail-value">{isLaymanMode ? getLaymanTransmission(car.transmission) : car.transmission}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Engine Capacity</span>
                <span className="detail-value">{car.engine}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Certified Mileage</span>
                <span className="detail-value">{isLaymanMode ? getLaymanMileage(car.mileage, car.fuelType) : car.mileage}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Seating Capacity</span>
                <span className="detail-value">{car.seats} Seater</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Safety Rating</span>
                <span className="detail-value">{isLaymanMode ? getLaymanSafety(car.safetyRating) : car.safetyRating}</span>
              </div>
            </div>
          </div>

          <div className="modal-description">
            <h3>About the Vehicle</h3>
            <p>{car.description}</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="action-btn-primary" onClick={onClose}>Close Spec Sheet</button>
          <a 
            href={`https://www.google.com/search?q=CarDekho+${encodeURIComponent(car.brand + ' ' + car.name)}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="action-btn-secondary"
          >
            Search on CarDekho ↗
          </a>
        </div>
      </div>
    </div>
  );
}
