import React, { useState } from 'react';

const AddMeme = ({ setMemes, goToDashboard }) => {
  const [formData, setFormData] = useState({ title: '', url: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.url) {
      alert("الرجاء تعبئة جميع الحقول!"); // Validation مطلوب
      return;
    }
    const newMeme = { id: Date.now(), title: formData.title, author: "أدمن", url: formData.url };
    setMemes(prev => [...prev, newMeme]);
    goToDashboard();
  };

  return (
    <div className="form-box">
      <h2>➕ إضافة ميم جديد</h2>
      <form onSubmit={handleSubmit} style={{maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '15px'}}>
        <input type="text" placeholder="عنوان الميم" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{padding: '10px'}} />
        <input type="text" placeholder="رابط الصورة" value={formData.url} onChange={e => setFormData({...formData, url: e.target.value})} style={{padding: '10px'}} />
        <button type="submit" style={{padding: '10px', background: 'var(--accent)', border: 'none', cursor: 'pointer'}}>حفظ ونشر</button>
      </form>
    </div>
  );
};

export default AddMeme;