import React from "react";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { mockContact } from "../data/mock";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-bold mb-4 text-purple-400">سارة ديزاين</h3>
            <p className="text-gray-300 leading-relaxed">
              نحول أفكارك إلى تصاميم مبهرة تحكي قصتك بأجمل الطرق
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 hover:text-purple-400 transition-colors">
                الرئيسية
              </a>
              <a href="/portfolio" className="block text-gray-300 hover:text-purple-400 transition-colors">
                أعمالي
              </a>
              <a href="/about" className="block text-gray-300 hover:text-purple-400 transition-colors">
                عني
              </a>
              <a href="/contact" className="block text-gray-300 hover:text-purple-400 transition-colors">
                اتصل بي
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4">تواصل معي</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start space-x-reverse space-x-3">
                <Mail size={18} className="text-purple-400" />
                <span className="text-gray-300 text-sm">{mockContact.email}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-reverse space-x-3">
                <Phone size={18} className="text-purple-400" />
                <span className="text-gray-300 text-sm">{mockContact.phone}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-reverse space-x-3">
                <MapPin size={18} className="text-purple-400" />
                <span className="text-gray-300 text-sm">{mockContact.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start space-x-reverse space-x-4 mt-6">
              <a 
                href={mockContact.social.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href={mockContact.social.behance} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.799 5.698c.589 0 1.105.051 1.549.154.444.102.805.272 1.084.51.279.238.472.539.58.903.108.364.162.788.162 1.271 0 .499-.062.942-.185 1.329-.123.387-.32.715-.592.984-.272.269-.618.464-1.038.585-.42.121-.928.182-1.523.182H3.5V5.698h4.299zm8.405.132c1.178 0 2.073.295 2.684.884.611.589.917 1.429.917 2.518v.565H17.67c.045.606.232 1.045.562 1.317.33.272.778.408 1.344.408.407 0 .763-.069 1.067-.206.304-.137.533-.315.687-.534h1.856c-.384.915-.934 1.609-1.651 2.083-.717.474-1.621.711-2.713.711-1.473 0-2.648-.439-3.525-1.317-.877-.878-1.316-2.1-1.316-3.667 0-1.567.416-2.789 1.249-3.667.833-.878 1.963-1.317 3.39-1.317v.222zm-8.405 2.738c.453 0 .808-.098 1.064-.295.256-.197.384-.497.384-.902 0-.405-.128-.705-.384-.902-.256-.197-.611-.295-1.064-.295H6.25v2.394h1.549z"/>
                </svg>
              </a>
              <a 
                href={mockContact.social.dribbble} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm7.568 5.302c1.4 1.5 2.252 3.5 2.273 5.698-.653-.126-1.542-.248-2.764-.248-.211 0-.427.006-.647.02-.14-3.237-1.002-6.07-2.97-8.536 1.8.665 3.416 1.816 4.108 3.066zm-1.394 10.936c-.704-3.1-2.666-5.7-5.604-6.98.86 2.302 1.445 4.973 1.627 7.892.925-.617 1.722-1.278 2.295-2.09.573-.81.93-1.71 1.018-2.642-.108.01-.218.018-.336.023zm-6.174-1.862c-.184-2.754-.748-5.307-1.57-7.534C8.616 4.46 6.23 4.85 4.474 6.702c1.06 1.06 2.474 1.65 4.026 1.65.553 0 1.093-.069 1.613-.199.42 1.313.747 2.68.887 4.127zm-7.263-7.61C6.26 4.26 8.884 3.11 11.737 3.11c.553 0 1.093.069 1.613.199-.825 2.22-1.389 4.77-1.572 7.523-1.553 0-2.967-.59-4.027-1.65zm7.737 16.932C8.884 20.89 6.26 19.74 4.737 17.24c1.06-1.06 2.474-1.65 4.026-1.65.553 0 1.093.069 1.613.199.183 2.754.747 5.304 1.571 7.531z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 سارة ديزاين. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;