import React from 'react';
import { X, Bell, Search, LogOut } from 'lucide-react';

const Sidebar = ({ currentPage, onNavigate, isMobileOpen, setIsMobileOpen }) => {
  const handleLogout = () => {
    setIsMobileOpen(false); // ferme le sidebar mobile
    onNavigate('LoginPage'); // ✅ nom exact du composant LoginPage
  };

  return (
    <>
      {/* Overlay mobile */}
      <div
        className={`fixed inset-0 bg-black/50 z-20 lg:hidden ${
          isMobileOpen ? 'block' : 'hidden'
        }`}
        onClick={() => setIsMobileOpen(false)}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64
        bg-[url('/images/bg-sidebar.jpeg')] bg-cover bg-center
        text-white transform ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition-transform duration-300`}
      >
        <div className="p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl">PRODUIT ROUGE</h2>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden text-white"
              style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'none' }}
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            <button
              onClick={() => {
                onNavigate('dashboard');
                setIsMobileOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-lg transition text-white"
              style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'transparent' }}
            >
              Tableau de bord
            </button>

            <button
              onClick={() => {
                onNavigate('hotels');
                setIsMobileOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-lg transition text-white"
              style={{ outline: 'none', boxShadow: 'none', border: 'none', background: 'transparent' }}
            >
              Liste des hôtels
            </button>
          </nav>

          {/* ===== BOTTOM / MOBILE ONLY ===== */}
          <div className="mt-auto lg:hidden">
            <hr className="my-6 border-white/30" />

            {/* Search */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none"
              />
              <Search
                className="absolute left-3 top-2.5 text-gray-500"
                size={20}
              />
            </div>

            {/* Icons */}
            <div className="flex items-center justify-between">
              <button
                className="text-white"
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
              >
                <Bell size={22} />
              </button>

              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-red-600"></div>

              {/* 🔴 LOGOUT */}
              <button
                onClick={handleLogout}
                className="text-white"
                title="Se déconnecter"
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
              >
                <LogOut size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
