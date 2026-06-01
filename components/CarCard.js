"use client";

import { useState } from 'react';

export default function CarCard({ car, isRecommended, matchScore, aiReason, onSelect, isLaymanMode }) {
  const [speaking, setSpeaking] = useState(false);

  // Generate a distinct theme color based on the brand for aesthetics
  const getBrandColor = (brand) => {
    switch (brand.toLowerCase()) {
      case 'tata': return 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
      case 'hyundai': return 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)';
      case 'maruti suzuki': return 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
      case 'honda': return 'linear-gradient(135deg, #cb2d3e 0%, #ef473a 100%)';
      case 'mahindra': return 'linear-gradient(135deg, #8a2387 0%, #e94057 50%, #f27121 100%)';
      case 'toyota': return 'linear-gradient(135deg, #1f4037 0%, #99f2c8 100%)';
      default: return 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)';
    }
  };

  const getCarTypeBadge = (type) => {
    if (!type) return null;
    switch (type.toLowerCase()) {
      case 'electric': return <span className="type-pill ev-pill">EV</span>;
      case 'hybrid': return <span className="type-pill hybrid-pill">Hybrid</span>;
      default: return <span className="type-pill regular-pill">ICE</span>;
    }
  };

  // Layman Translations
  const getLaymanFuel = (fuel) => {
    if (!fuel) return 'N/A';
    switch (fuel.toLowerCase()) {
      case 'electric': return 'Electric (Eco)';
      case 'cng': return 'CNG (Very Cheap)';
      case 'petrol': return 'Petrol (Standard)';
      case 'diesel': return 'Diesel (Highway)';
      case 'hybrid': return 'Hybrid (Saves Gas)';
      default: return fuel;
    }
  };

  const getLaymanTransmission = (trans) => {
    if (!trans) return 'N/A';
    const lower = trans.toLowerCase();
    if (lower.includes('automatic') || lower.includes('cvt') || lower.includes('amt') || lower.includes('dct') || lower.includes('torque converter')) {
      return 'Automatic (No Clutch)';
    }
    return 'Manual (Gears)';
  };

  const getLaymanRange = (range) => {
    if (!range) return 'N/A';
    const r = parseInt(range, 10);
    if (isNaN(r)) return range;
    if (r >= 900) return `${r}km (Fewer Stops)`;
    if (r >= 500) return `${r}km (Long Drive)`;
    return `${r}km (City Drive)`;
  };

  const getLaymanSafety = (safety) => {
    if (!safety) return 'N/A';
    if (safety.includes('5')) return 'Best Safety (5 Star)';
    if (safety.includes('4')) return 'Very Safe (4 Star)';
    return 'Standard Safe';
  };

  // TTS Reader
  const handleReadAloud = (e) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }
      
      const fuelText = isLaymanMode ? getLaymanFuel(car.fuelType) : car.fuelType;
      const gearText = isLaymanMode ? getLaymanTransmission(car.transmission) : car.transmission;
      const safetyText = isLaymanMode ? getLaymanSafety(car.safetyRating) : car.safetyRating;
      const speechText = `${car.brand} ${car.name}. Price starting at ${car.price.split(' - ')[0]}. Body style is ${car.bodyType}. Fuel type is ${fuelText}. Transmission is ${gearText}. Safety rating is ${safetyText}. Description: ${car.description}`;
      
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-Speech is not supported in this browser.");
    }
  };

  return (
    <div className={`car-card ${isRecommended ? 'recommended-card' : ''}`}>
      {isRecommended && (
        <div className="ai-badge">
          <svg className="ai-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 8a4 4 0 100 8 4 4 0 000-8z"/>
          </svg>
          AI Match: {matchScore}%
        </div>
      )}

      {/* Styled Car Image Box */}
      <div className="car-image-container" style={{ background: getBrandColor(car.brand) }}>
        {car.imageUrl ? (
          <img 
            src={car.imageUrl} 
            alt={car.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
          />
        ) : (
          <>
            <div className="car-brand-watermark">{car.brand}</div>
            <div className="car-model-name-overlay">{car.name}</div>
          </>
        )}
        <div className="car-body-badge">{car.bodyType}</div>
        <div className="car-type-badge-container">{getCarTypeBadge(car.carType)}</div>
      </div>

      <div className="car-card-body">
        <div className="car-card-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="car-brand-tag">{car.brand}</span>
              <button 
                onClick={handleReadAloud} 
                className="speak-btn-mini"
                title={speaking ? "Stop Reading" : "Read Car Details Aloud"}
                aria-label="Read Car Details Aloud"
              >
                {speaking ? 'Stop' : 'Listen'}
              </button>
            </div>
            <h3 className="car-title">{car.name}</h3>
          </div>
          <span className="car-price-tag">{car.price.split(' - ')[0]}</span>
        </div>

        <p className="car-desc-excerpt">{car.description}</p>

        <div className="car-specs-grid">
          <div className="spec-badge">
            <span className="spec-label">Fuel</span>
            <span className="spec-value">{isLaymanMode ? getLaymanFuel(car.fuelType) : car.fuelType}</span>
          </div>
          <div className="spec-badge">
            <span className="spec-label">Gear</span>
            <span className="spec-value">{isLaymanMode ? getLaymanTransmission(car.transmission) : car.transmission}</span>
          </div>
          <div className="spec-badge">
            <span className="spec-label">Range</span>
            <span className="spec-value">{isLaymanMode ? getLaymanRange(car.fuelRange) : (car.fuelRange ? `${car.fuelRange} km` : 'N/A')}</span>
          </div>
          <div className="spec-badge">
            <span className="spec-label">Safety</span>
            <span className="spec-value">{isLaymanMode ? getLaymanSafety(car.safetyRating) : `${car.safetyRating.split(' ')[0]} Star`}</span>
          </div>
        </div>

        {isRecommended && aiReason && (
          <div className="ai-reason-box">
            <strong>Why it fits:</strong>
            <p>{aiReason}</p>
          </div>
        )}

        <button 
          onClick={() => onSelect(car)} 
          className="view-details-btn"
        >
          View Full Specifications
        </button>
      </div>
    </div>
  );
}
