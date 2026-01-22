import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import HotelsList from './components/HotelsList';
import CreateHotel from './components/CreateHotel';

export default function App() {
  // ✅ Harmonisation : LoginPage au lieu de 'login'
  const [currentPage, setCurrentPage] = useState('LoginPage');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderPage = () => {
    if (currentPage === 'LoginPage') {
      return <LoginPage onNavigate={setCurrentPage} />;
    }
    if (currentPage === 'register') {
      return <RegisterPage onNavigate={setCurrentPage} />;
    }
    if (currentPage === 'forgot-password') {
      return <ForgotPasswordPage onNavigate={setCurrentPage} />;
    }

    // ✅ Pages connectées (dashboard, hotels, etc.)
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
        <Sidebar 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
          isMobileOpen={isMobileOpen} 
          setIsMobileOpen={setIsMobileOpen} 
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile top bar */}
          <div className="lg:hidden bg-white shadow-sm px-4 py-3 flex items-center flex-shrink-0">
            <button onClick={() => setIsMobileOpen(true)}>
              <Menu size={24} />
            </button>
          </div>

          {/* Desktop Navbar */}
          <div className="hidden lg:block">
            {/* ✅ Passer onNavigate au Navbar pour que le bouton LogOut fonctionne */}
            <Navbar showWelcome={currentPage === 'dashboard'} onNavigate={setCurrentPage} />
          </div>

          {/* Contenu principal */}
          <div className="flex-1 overflow-y-auto">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'hotels' && <HotelsList onNavigate={setCurrentPage} />}
            {currentPage === 'create-hotel' && <CreateHotel onNavigate={setCurrentPage} />}
          </div>
        </div>
      </div>
    );
  };

  return <div className="h-screen w-screen overflow-hidden">{renderPage()}</div>;
}
