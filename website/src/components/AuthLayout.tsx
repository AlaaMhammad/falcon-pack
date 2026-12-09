import { Outlet } from 'react-router';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#1A1D23] max-w-[470px] mx-auto">
      <Outlet />
    </div>
  );
}
