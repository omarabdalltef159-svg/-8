import React from 'react';

const MemeForm = ({ editingMeme, errorMessage, onSubmit }) => {
  return (
    <div className="form-container">
      <h2>{editingMeme ? 'تحديث بيانات الميم' : 'إضافة ميم جديد للمراجعة'}</h2>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      <form onSubmit={onSubmit}>
        <div className="input-group">
          <label>عنوان الميم</label>
          <input name="title" defaultValue={editingMeme?.title || ''} placeholder="مثال: ميم مضحك" required />
        </div>
        <div className="input-group">
          <label>رابط الصورة</label>
          <input name="url" defaultValue={editingMeme?.url || ''} placeholder="https://..." required />
        </div>
        <button type="submit" className="submit-btn">
          {editingMeme ? 'حفظ التغييرات' : 'إرسال للمراجعة'}
        </button>
      </form>
    </div>
  );
};

export default MemeForm;