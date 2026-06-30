import React, { useState } from 'react';
import Loader from '../components/Loader';
import './Login.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true); // تشغيل Overlay

    setTimeout(() => {
      if (email === 'admin@meme.com' && password === 'A12345624@#') {
        setError('');
        onLogin(); // الانتقال للصفحة الرئيسية
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        setIsLoading(false); // إخفاء Overlay عند الخطأ
      }
    }, 1500); // تأخير لإظهار التحميل بشكل جميل
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>تسجيل الدخول 🔐</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@meme.com"
              required 
            />
          </div>
          <div className="input-group">
            <label>كلمة المرور</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="123456"
              required 
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="login-btn" disabled={isLoading}>
            دخول
          </button>
        </form>
      </div>

      {isLoading && <Loader message="جارٍ تسجيل الدخول..." />}
    </div>
  );
};

export default Login;
