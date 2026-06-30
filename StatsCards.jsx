import React from 'react';

const StatsCards = ({ total, approved, pending }) => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <h4>إجمالي الصور</h4>
        <p>{total}</p>
      </div>
      <div className="stat-card">
        <h4>المعتمدة</h4>
        <p>{approved}</p>
      </div>
      <div className="stat-card">
        <h4>بانتظار المراجعة</h4>
        <p>{pending}</p>
      </div>
    </div>
  );
};

export default StatsCards;