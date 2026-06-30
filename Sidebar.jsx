import React from 'react';
import { LayoutDashboard, Settings, PlusCircle, LogOut, XCircle } from 'lucide-react';

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen, page, handleNavigation, setIsLoggedIn, setEditingMeme }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-toggle-area">
        <button className="toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <XCircle /> : <LayoutDashboard />}
        </button>
      </div>
      <nav className="nav-menu">
        <button onClick={() => handleNavigation('dashboard', '/dashboard')} className={page === 'dashboard' ? 'active' : ''}>
          <LayoutDashboard size={20} /> <span>المعرض العام</span>
        </button>
        <button onClick={() => handleNavigation('management', '/dashboard')} className={page === 'management' ? 'active' : ''}>
          <Settings size={20} /> <span>إدارة المحتوى</span>
        </button>
        <button onClick={() => { setEditingMeme(null); handleNavigation('add', '/add'); }} className={page === 'add' ? 'active' : ''}>
          <PlusCircle size={20} /> <span>إضافة ميم</span>
        </button>
        <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
          <LogOut size={20} /> <span>خروج</span>
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;