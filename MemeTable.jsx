import React from 'react';

const MemeTable = ({ memes, setEditingMeme, handleNavigation, setApprovedMemes, approvedMemes }) => {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr><th>العنوان</th><th>الصورة</th><th>الإجراءات</th></tr>
        </thead>
        <tbody>
          {memes.map(m => (
            <tr key={m.id}>
              <td style={{ fontWeight: 'bold' }}>{m.title}</td>
              <td><img src={m.url} style={{ width: '60px', borderRadius: '4px' }} alt="" /></td>
              <td>
                <div className="table-actions">
                  <button className="action-btn edit-btn" onClick={() => { setEditingMeme(m); handleNavigation('add', '/add'); }}>تعديل</button>
                  <button className="action-btn delete-btn" onClick={() => setApprovedMemes(approvedMemes.filter(x => x.id !== m.id))}>حذف</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MemeTable;