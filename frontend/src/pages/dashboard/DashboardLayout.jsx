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
    <div className="min-h-screen bg-slate-100/70 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between shrink-0 shadow-xl">
        <div className="space-y-8">
          
          {/* Store Badge Header */}
          <div className="flex items-center gap-3 border-b border-slate-800 pb-6">
            <img
              src={owner?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={owner?.storeName}
              className="w-10 h-10 rounded-xl object-cover border border-slate-700"
            />
            <div className="overflow-hidden">
              <h3 className="font-bold text-white text-sm truncate flex items-center gap-1">
                {owner?.storeName}
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              </h3>
              <p className="text-[11px] text-slate-400 truncate">Owner: {owner?.name}</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1 text-sm font-semibold">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive('/dashboard') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/dashboard/products"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive('/dashboard/products') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>My Products</span>
            </Link>

            <Link
              to="/dashboard/products/new"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive('/dashboard/products/new') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Product</span>
            </Link>

            <Link
              to="/dashboard/profile"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive('/dashboard/profile') ? 'bg-emerald-600 text-white shadow-md' : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile Settings</span>
            </Link>
          </nav>

        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800 space-y-3">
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
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* Dashboard Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-7xl overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
};

export default DashboardLayout;
