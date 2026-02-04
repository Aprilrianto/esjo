"use client";

import { ShoppingBag, MapPin, Phone, Instagram, Menu, X, ChevronRight, Star, Heart } from 'lucide-react';

const Footer = () => {
  // Ganti dengan username Instagram asli tanpa '@'
  const instagramUsername = "esjo_pisangijo"; 

  return (
    <footer id="kontak" className="bg-[#2C3912] text-white pt-16 pb-8 rounded-t-[3rem] mt-[-2rem] relative z-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-black mb-4 flex items-center gap-2">
            <span className="text-[#8CAE68]">ES</span>JO
          </h2>
          <p className="text-gray-400 max-w-sm">
            Menghadirkan cita rasa tradisional pisang ijo dengan sentuhan modern. Dibuat dengan cinta untuk pecinta kuliner manis.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Navigasi</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#tentang" className="hover:text-[#8CAE68] transition-colors">Tentang Kami</a></li>
            <li><a href="#produk" className="hover:text-[#8CAE68] transition-colors">Menu Spesial</a></li>
            <li><a href="#lokasi" className="hover:text-[#8CAE68] transition-colors">Lokasi</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Hubungi Kami</h4>
          <ul className="space-y-4">
            
            {/* --- LINK INSTAGRAM --- */}
            <li className="flex items-center gap-3">
              <div className="bg-[#4A5D23] p-2 rounded-lg"><Instagram size={18} /></div>
              <a 
                href={`https://www.instagram.com/${instagramUsername}/`}
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors hover:underline"
              >
                @{instagramUsername}
              </a>
            </li>

            <li className="flex items-center gap-3">
              <div className="bg-[#4A5D23] p-2 rounded-lg"><Phone size={18} /></div>
              <span className="text-gray-300">+62 8539-9492-484</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} ESJO Pisang Ijo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;