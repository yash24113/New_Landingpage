import React, { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="text-2xl font-bold text-slate-900">FabricPro</a>

          {/* Hamburger for mobile */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-slate-700 hover:text-slate-900 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#products" className="text-slate-700 hover:text-slate-900 font-medium">Products</a>
            <a href="#about" className="text-slate-700 hover:text-slate-900 font-medium">About</a>
            <a href="#faq" className="text-slate-700 hover:text-slate-900 font-medium">FAQ</a>
            <a href="#contact" className="text-slate-700 hover:text-slate-900 font-medium">Contact</a>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium">Get Quote</a>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay */}
      {isMenuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-300"
        ></div>
      )}

      {/* Full-Screen Left Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200">
          <span className="text-xl font-bold text-slate-900">Menu</span>
          <button onClick={closeMenu} className="text-slate-700 hover:text-red-600 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-start px-6 py-8 space-y-6 text-lg">
          <a onClick={closeMenu} href="#products" className="text-slate-700 hover:text-slate-900">Products</a>
          <a onClick={closeMenu} href="#about" className="text-slate-700 hover:text-slate-900">About</a>
          <a onClick={closeMenu} href="#faq" className="text-slate-700 hover:text-slate-900">FAQ</a>
          <a onClick={closeMenu} href="#contact" className="text-slate-700 hover:text-slate-900">Contact</a>
          <a
            onClick={closeMenu}
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white text-center w-full py-2 rounded-lg font-medium"
          >
            Get Quote
          </a>
        </div>
      </div>
    </nav>
  );
}
