import React from 'react';
import { Bell, Search, LogOut } from 'lucide-react';

const Navbar = ({ showWelcome = false, onNavigate }) => {

  const handleLogout = () => {
    onNavigate('LoginPage'); // ✅ mettre le nom exact du composant
  };

  return (
    <div>
      <div className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>

        {/* Desktop only */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={20}
            />
          </div>

          <button className="relative">
            <Bell size={24} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-red-600"></div>

          {/* 🔴 LOGOUT DESKTOP */}
          <button
            onClick={handleLogout}
            title="Se déconnecter"
            style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
          >
            <LogOut size={24} className="text-gray-600 hover:text-red-500 transition" />
          </button>
        </div>
      </div>

      {showWelcome && (
        <div className="bg-gradient-to-r from-white to-white px-6 py-6 text-black">
          <h2 className="text-xl mb-2">Bienvenue sur Red Product</h2>
        </div>
      )}
    </div>
  );
};

export default Navbar;
