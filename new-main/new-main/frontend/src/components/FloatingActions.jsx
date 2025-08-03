import React, { useState } from "react";
import { MessageCircle, Instagram, Phone } from "lucide-react";
import { mockContact } from "../data/mock";

const FloatingActions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = () => {
    const phoneNumber = mockContact.phone.replace(/[-\s+]/g, ''); // Clean phone number
    const message = encodeURIComponent("مرحباً! أريد الاستفسار عن خدمات التصميم 🎨");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleInstagram = () => {
    window.open(mockContact.social.instagram, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${mockContact.phone}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Action Buttons */}
      <div className={`flex flex-col-reverse items-end space-y-reverse space-y-3 transition-all duration-300 ${
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsApp}
          className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200 group"
          title="تواصل عبر الواتساب"
        >
          <MessageCircle size={24} />
          <span className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            واتساب
          </span>
        </button>

        {/* Instagram Button */}
        <button
          onClick={handleInstagram}
          className="bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200 group"
          title="تابعني على الانستجرام"
        >
          <Instagram size={24} />
          <span className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            انستجرام
          </span>
        </button>

        {/* Call Button */}
        <button
          onClick={handleCall}
          className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200 group"
          title="اتصل بي"
        >
          <Phone size={24} />
          <span className="absolute right-14 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            اتصال
          </span>
        </button>
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-xl transform transition-all duration-300 ${
          isOpen ? 'rotate-45' : 'rotate-0'
        } hover:scale-110`}
        title="خيارات التواصل"
      >
        <MessageCircle size={28} className={isOpen ? 'rotate-45' : ''} />
      </button>

      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-purple-600 rounded-full animate-ping opacity-20"></div>
    </div>
  );
};

export default FloatingActions;