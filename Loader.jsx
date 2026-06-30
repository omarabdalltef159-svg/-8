import React from 'react';
import './Loader.css';

const Loader = ({ message = 'جارٍ التحميل...' }) => {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="dots-loader">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default Loader;
