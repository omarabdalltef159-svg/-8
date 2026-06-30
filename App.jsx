import { Routes, Route, useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { initialMemes } from './data/memesData'; 
import Login from './pages/Login';
import Loader from './components/Loader';
import Sidebar from './components/Sidebar';
import MemeTable from './components/MemeTable';
import { CheckCircle, Clock, Download, Eye, Search } from 'lucide-react';
import './App.css';

const isValidImageUrl = (url) => {
  return /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp|svg|bmp))($|\?.*)$/i.test(url);
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [editingMeme, setEditingMeme] = useState(null);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('جارٍ التحميل...');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [page, setPage] = useState('dashboard');
  const [previewImg, setPreviewImg] = useState('');
  const [urlError, setUrlError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [approvedMemes, setApprovedMemes] = useState(() => {
    const saved = localStorage.getItem('approvedMemes');
    return saved ? JSON.parse(saved) : []; 
  });

  const [pendingMemes, setPendingMemes] = useState(() => {
    const savedPending = localStorage.getItem('pendingMemes');
    return savedPending ? JSON.parse(savedPending) : [];
  });

  useEffect(() => {
    const fetchMemes = async () => {
      const saved = localStorage.getItem('approvedMemes');
      if (!saved || JSON.parse(saved).length === 0) {
        setLoadingMessage('جاري جلب الميمز من السيرفر...');
        setIsLoading(true);
        try {
          const response = await fetch('https://api.imgflip.com/get_memes');
          const data = await response.json();
          if (data.success) {
            const apiMemes = data.data.memes.slice(0, 10).map(m => ({
              id: m.id, title: m.name, url: m.url
            }));
            setApprovedMemes(apiMemes);
          }
        } catch (error) { setApprovedMemes(initialMemes); }
        setIsLoading(false);
      }
    };
    fetchMemes();
  }, []);

  useEffect(() => {
    localStorage.setItem('approvedMemes', JSON.stringify(approvedMemes));
    localStorage.setItem('pendingMemes', JSON.stringify(pendingMemes));
  }, [approvedMemes, pendingMemes]);

  const filteredMemes = approvedMemes.filter(meme => 
    meme.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownload = async (url, title) => {
    setLoadingMessage('جاري التحميل...');
    setIsLoading(true);
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${title.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (e) { window.open(url, '_blank'); }
    setIsLoading(false);
  };

  // دالة تسجيل الخروج المطلوبة
  const handleLogout = async () => {
    setLoadingMessage('جارٍ تسجيل الخروج...');
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800)); // محاكاة وقت الخروج
    setIsLoggedIn(false);
    navigate('/');
    setIsLoading(false);
  };

  const handleSaveMeme = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const url = e.target.url.value;
    if (!isValidImageUrl(url)) { setUrlError('الرابط غير صالح!'); return; }
    setUrlError('');
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if (editingMeme) {
      setApprovedMemes(approvedMemes.map(m => m.id === editingMeme.id ? { ...m, title, url } : m));
      setEditingMeme(null);
    } else {
      setPendingMemes([{ id: Date.now(), title, url }, ...pendingMemes]);
    }
    setPage('dashboard'); navigate('/dashboard'); setIsLoading(false);
  };

  const handleApprove = async (meme) => {
    setLoadingMessage('جارٍ قبول الميم...');
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setApprovedMemes([meme, ...approvedMemes]);
    setPendingMemes(pendingMemes.filter(p => p.id !== meme.id));
    setIsLoading(false);
  };

  const handleNavigation = async (targetPage, path) => {
    setLoadingMessage(`جارٍ الانتقال...`);
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setPage(targetPage);
    navigate(path);
    setIsLoading(false);
  };

  if (!isLoggedIn) return <Login onLogin={() => {
    setLoadingMessage('جارٍ التحقق من البيانات...');
    setIsLoading(true);
    setTimeout(() => { setIsLoggedIn(true); setIsLoading(false); navigate('/dashboard'); }, 1000);
  }} />;

  return (
    <div className={`app-layout ${isSidebarOpen ? 'side-open' : 'side-closed'}`}>
      
      <Sidebar 
        isSidebarOpen={isSidebarOpen} 
        setIsSidebarOpen={setIsSidebarOpen}
        page={page}
        handleNavigation={handleNavigation}
        setIsLoggedIn={handleLogout} // نمرر دالة الخروج المعدلة
        setEditingMeme={setEditingMeme}
      />

      <main className="main-viewport">
        <Routes>
          <Route path="/dashboard" element={
            <div className="dashboard-wrapper">
              {page === 'dashboard' ? (
                <>
                  <div className="main-content-area">
                    <div className="stats-container">
                      <div className="stat-card"><h4>الإجمالي</h4><p>{approvedMemes.length + pendingMemes.length}</p></div>
                      <div className="stat-card"><h4>المعتمدة</h4><p>{approvedMemes.length}</p></div>
                      <div className="stat-card"><h4>الطلبات</h4><p>{pendingMemes.length}</p></div>
                    </div>

                    {/* ✅ تنسيق البحث المطور */}
                    <div className="filter-bar">
                        <div className="search-wrapper" style={{width: '100%', maxWidth: '400px'}}>
                            <Search className="search-icon" size={18} />
                            <input 
                                type="text" 
                                className="search-input" 
                                placeholder="ابحث عن ميم بالاسم..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="approved-section">
                      <h2 className="section-title"><CheckCircle color="#03dac6" size={24} /> المعرض المعتمد</h2>
                      <div className="meme-grid">
                        {filteredMemes.map(m => (
                          <div key={m.id} className="meme-card">
                            <img src={m.url} alt="" className="meme-img" />
                            <div className="card-footer">
                                <p><b>{m.title}</b></p>
                                <div className="action-group">
                                    <button className="preview-btn" onClick={() => setPreviewImg(m.url)}><Eye size={14}/> معاينة</button>
                                    <button className="download-btn" onClick={() => handleDownload(m.url, m.title)}><Download size={14}/> تحميل</button>
                                </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="vertical-divider"></div>
                  
                  <div className="sidebar-content-area">
                    <h3 className="section-title"><Clock color="#bb86fc" size={24} /> المراجعة ({pendingMemes.length})</h3>
                    <div className="pending-list">
                      {pendingMemes.length === 0 ? <p className="empty-state">لا توجد طلبات</p> : 
                        pendingMemes.map(m => (
                          <div key={m.id} className="pending-card">
                            <img src={m.url} alt="" />
                            <div className="meme-title-center"><p><b>{m.title}</b></p></div>
                            <div className="action-group">
                              <button className="approve-btn" onClick={() => handleApprove(m)}>قبول</button>
                              <button className="reject-btn" onClick={() => {
                                setPendingMemes(pendingMemes.filter(p => p.id !== m.id));
                              }}>رفض</button>
                            </div>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                </>
              ) : (
                <div className="management-view-container" style={{ width: '100%' }}>
                  <h2 className="section-title">إدارة المحتوى</h2>
                  {/* بحث سريع في الجدول أيضاً */}
                  <div className="search-wrapper" style={{width: '100%', maxWidth: '300px', marginBottom: '20px'}}>
                      <Search className="search-icon" size={18} />
                      <input 
                        type="text" 
                        className="search-input" 
                        placeholder="البحث في الجدول..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                  </div>
                  
                  <MemeTable 
                    memes={filteredMemes}
                    setEditingMeme={setEditingMeme}
                    handleNavigation={handleNavigation}
                    setApprovedMemes={setApprovedMemes}
                    approvedMemes={approvedMemes}
                    setIsLoading={setIsLoading}
                  />
                </div>
              )}
            </div>
          }/>

          <Route path="/add" element={
            <div className="form-container">
              <h2>{editingMeme ? '📝 تعديل الميم' : '➕ إضافة ميم جديد'}</h2>
              <form onSubmit={handleSaveMeme}>
                <input name="title" defaultValue={editingMeme?.title || ''} placeholder="عنوان الميم" required />
                <input name="url" defaultValue={editingMeme?.url || ''} placeholder="رابط الصورة" required onChange={() => setUrlError('')} />
                {urlError && <p className="error-message" style={{color: '#cf6679'}}>{urlError}</p>}
                <button type="submit" className="submit-btn">{editingMeme ? 'تحديث' : 'إرسال للمراجعة'}</button>
              </form>
            </div>
          }/>
        </Routes>
      </main>

      {previewImg && (
        <div className="modal" onClick={() => setPreviewImg('')}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <img src={previewImg} alt="Preview" />
            </div>
        </div>
      )}
      {isLoading && <Loader message={loadingMessage} />}
    </div>
  );
};

export default App;