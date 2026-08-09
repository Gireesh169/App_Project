import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, User, LogOut, Store, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
  const { owner, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col md:flex-row pb-16 md:pb-0">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 p-5 md:p-6 flex flex-col justify-between shrink-0 shadow-xl">
        <div className="space-y-6 md:space-y-8">
          
          {/* Store Badge Header */}
          <div className="flex items-center justify-between md:justify-start gap-3 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={owner?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt={owner?.storeName}
                className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0"
              />
              <div className="overflow-hidden">
                <h3 className="font-bold text-white text-sm truncate flex items-center gap-1">
                  {owner?.storeName}
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </h3>
                <p className="text-[11px] text-slate-400 truncate">Owner: {owner?.name}</p>
              </div>
            </div>

            <Link
              to="/"
              className="md:hidden p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg text-xs flex items-center gap-1 font-semibold shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span>Public Site</span>
            </Link>
          </div>

          {/* Navigation Items - Horizontal Scroll on Mobile, Vertical on Desktop */}
          <nav className="flex md:flex-col overflow-x-auto no-scrollbar gap-2 md:gap-1 text-xs md:text-sm font-semibold pb-2 md:pb-0">
            <Link
              to="/dashboard"
              className={`flex items-center gap-2 md:gap-3 px-3.5 md:px-4 py-2.5 md:py-3 rounded-xl transition-colors whitespace-nowrap active-tap ${
                isActive('/dashboard') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/dashboard/products"
              className={`flex items-center gap-2 md:gap-3 px-3.5 md:px-4 py-2.5 md:py-3 rounded-xl transition-colors whitespace-nowrap active-tap ${
                isActive('/dashboard/products') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>My Products</span>
            </Link>

            <Link
              to="/dashboard/products/new"
              className={`flex items-center gap-2 md:gap-3 px-3.5 md:px-4 py-2.5 md:py-3 rounded-xl transition-colors whitespace-nowrap active-tap ${
                isActive('/dashboard/products/new') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Product</span>
            </Link>

            <Link
              to="/dashboard/profile"
              className={`flex items-center gap-2 md:gap-3 px-3.5 md:px-4 py-2.5 md:py-3 rounded-xl transition-colors whitespace-nowrap active-tap ${
                isActive('/dashboard/profile') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile Settings</span>
            </Link>
          </nav>

        </div>

        {/* Footer Actions */}
        <div className="hidden md:block pt-6 border-t border-slate-800 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white px-2 py-1 transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span>View Public Storefront</span>
          </Link>

          <button
            onClick={handleLogout}
            type="button"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer active-tap"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* Dashboard Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl overflow-y-auto mb-12 md:mb-0">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;
