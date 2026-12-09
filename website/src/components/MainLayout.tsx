import { Outlet, useLocation, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem('falcon_auth');
    if (!auth) {
      navigate('/auth/login');
    }
  }, [navigate]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/app', label: 'التحكم' },
    { path: '/app/report', label: 'إبلاغ' },
    { path: '/app/safety', label: 'سلامة' },
    { path: '/app/history', label: 'السجل' },
    { path: '/app/profile', label: 'الحساب' },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20 max-w-[470px] mx-auto">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[470px] bg-[#23262D] border-t border-[#374151] safety-shadow-lg z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex-1 h-full flex flex-col items-center justify-center transition-colors ${
                isActive(item.path)
                  ? 'text-[#F59E0B] bg-[#2D3139]'
                  : 'text-[#9CA3AF] hover:text-[#E8E9EB]'
              }`}
            >
              <span className="text-xs font-semibold tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}