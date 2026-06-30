import React from 'react';

const StatsCards = ({ total, approved, pending }) => (
  <div className="stats-container">
    <div className="stat-card"><h4>الإجمالي</h4><p>{total}</p></div>
    <div className="stat-card"><h4>المعتمدة</h4><p>{approved}</p></div>
    <div className="stat-card"><h4>الطلبات</h4><p>{pending}</p></div>
  </div>
);

export default StatsCards;