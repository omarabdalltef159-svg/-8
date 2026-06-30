import React from 'react';

const ManagementTable = ({ data, onEdit, onDelete }) => {
  return (
    <div className="management-view">
      <h2 className="section-title">لوحة التحكم بالمحتوى</h2>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>العنوان</th>
              <th>المعاينة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td><img src={item.url} className="table-img" alt={item.title} /></td>
                <td>
                  <div className="table-actions">
                    <button className="action-btn edit-btn" onClick={() => onEdit(item)}>تعديل</button>
                    <button className="action-btn delete-btn" onClick={() => onDelete(item.id)}>حذف</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagementTable;