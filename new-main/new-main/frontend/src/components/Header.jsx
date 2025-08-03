import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, Instagram } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { openWhatsApp, openInstagram } from "../utils/whatsapp";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "الرئيسية" },
    { path: "/portfolio", label: "أعمالي" },
    { path: "/about", label: "عني" },
    { path: "/contact", label: "اتصل بي" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-purple-600 transition-colors">
            سارة ديزاين
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-reverse space-x-6">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`text-sm font-medium transition-colors hover:text-purple-600 ${
                  isActive(path) 
                    ? "text-purple-600 border-b-2 border-purple-600 pb-1" 
                    : "text-gray-700"
                }`}
              >
                {label}
              </Link>
            ))}
            
            {/* Quick Contact Buttons */}
            <div className="flex items-center space-x-reverse space-x-3 border-r border-gray-200 pr-6">
              <button
                onClick={() => openWhatsApp()}
                className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                title="تواصل واتساب"
              >
                <MessageCircle size={18} />
              </button>
              <button
                onClick={openInstagram}
                className="bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                title="انستجرام"
              >
                <Instagram size={18} />
              </button>
            </div>

            {isAuthenticated && (
              <Link
                to="/admin"
                className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                لوحة التحكم
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <nav className="py-4 space-y-2">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-2 text-sm font-medium transition-colors hover:bg-purple-50 hover:text-purple-600 ${
                    isActive(path) ? "text-purple-600 bg-purple-50" : "text-gray-700"
                  }`}
                >
                  {label}
                </Link>
              ))}
              
              {/* Mobile Quick Contact */}
              <div className="flex justify-center space-x-reverse space-x-4 py-3 border-t border-gray-100 mt-3">
                <button
                  onClick={() => {
                    openWhatsApp();
                    setIsMenuOpen(false);
                  }}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center"
                >
                  <MessageCircle size={16} className="ml-2" />
                  واتساب
                </button>
                <button
                  onClick={() => {
                    openInstagram();
                    setIsMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center"
                >
                  <Instagram size={16} className="ml-2" />
                  انستجرام
                </button>
              </div>

              {isAuthenticated && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block mx-4 mt-4 bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium text-center hover:bg-purple-700 transition-colors"
                >
                  لوحة التحكم
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;