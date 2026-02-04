"use client";

import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Phone, Instagram, Menu, X, ChevronRight, Star, Heart } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- KONFIGURASI WHATSAPP ---
  const phoneNumber = "6285399492484"; // GANTI dengan nomor WA asli Anda (format 62...)
  const message = "Halo Admin ESJO, saya ingin memesan menu..."; // Pesan otomatis
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  // ---------------------------

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang Kami", href: "#tentang" },
    { name: "Produk", href: "#produk" },
    { name: "Lokasi", href: "#lokasi" },
    { name: "Kontak", href: "#kontak" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-extrabold text-2xl tracking-tighter text-[#4A5D23] flex items-center gap-2">
          <img src="/Image/logo.png" alt="ESJO Logo" className="w-20 h-20"/><i></i>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[#4A5D23] font-medium hover:text-[#8CAE68] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#8CAE68] transition-all group-hover:w-full"></span>
            </a>
          ))}
          
          {/* TOMBOL PESAN SEKARANG (Updated ke WhatsApp) */}
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#4A5D23] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#364419] transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-green-900/20 cursor-pointer flex items-center justify-center"
          >
            Pesan Sekarang
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#4A5D23]">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-green-100 p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-[#4A5D23] font-medium block p-2 hover:bg-green-50 rounded-lg"
            >
              {link.name}
            </a>
          ))}
          {/* Tambahan Tombol Pesan di Mobile Menu (Opsional agar konsisten) */}
          <a 
             href={whatsappUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="bg-[#4A5D23] text-white text-center py-2 rounded-lg font-bold"
          >
            Pesan Sekarang
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;