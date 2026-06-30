import React, { useState, useEffect } from 'react';
import { initialMemes } from '../data/memesData';

const Dashboard = () => {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // محاكاة جلب البيانات
    const timer = setTimeout(() => {
      setMemes(initialMemes);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const deleteMeme = (id) => {
    setMemes(memes.filter(m => m.id !== id));
  };

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>جاري التحميل...</div>;

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2 style={{color: '#bb86fc'}}>Meme Admin</h2>
        <nav>
          <p>🏠 لوحة التحكم</p>
          <p>➕ إضافة ميم</p>
        </nav>
      </aside>

      <main className="main-content">
        <section className="stats-grid">
          <div className="stat-card"><h3>{memes.length}</h3><p>إجمالي الميمز</p></div>
          <div className="stat-card"><h3>5</h3><p>مساهمين</p></div>
          <div className="stat-card"><h3>120</h3><p>تفاعل اليوم</p></div>
        </section>

        <table className="meme-table">
          <thead>
            <tr>
              <th>العنوان</th>
              <th>الكاتب</th>
              <th>التحكم</th>
            </tr>
          </thead>
          <tbody>
            {memes.map(meme => (
              <tr key={meme.id}>
                <td>{meme.title}</td>
                <td>{meme.author}</td>
                <td>
                  <button className="btn-delete" onClick={() => deleteMeme(meme.id)}>حذف</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Dashboard;