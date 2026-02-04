"use client";
import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Phone, Instagram, Menu, X, ChevronRight, Star, Heart } from 'lucide-react';

const TentangKami = () => {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute inset-0 bg-[#4A5D23] rounded-3xl rotate-3 transition-transform group-hover:rotate-6"></div>
            <div className="relative bg-[#F3F8EA] h-[400px] rounded-3xl overflow-hidden shadow-xl border-4 border-white flex items-center justify-center">
               <div className="text-center p-8">
                 <h3 className="text-4xl font-black text-[#8CAE68] mb-2">100%</h3>
                 <p className="text-[#4A5D23] font-bold">Bahan Alami</p>
                 <div className="my-4 w-16 h-1 bg-[#4A5D23] mx-auto rounded-full"></div>
                 <p className="text-gray-600">Tanpa pemanis buatan, dibuat fresh setiap pagi.</p>
               </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-sm font-bold tracking-widest text-[#8CAE68] uppercase">Tentang ESJO</h2>
            <h3 className="text-4xl font-bold text-[#2C3912]">Kenikmatan Autentik yang Tak Lekang Waktu</h3>
            <p className="text-gray-600 leading-relaxed">
              Berawal dari resep keluarga turun-temurun, <strong>ESJO</strong> hadir untuk mengobati kerinduan akan kuliner khas Makassar. Pisang ijo kami dibuat dengan presisi—kulit dadar yang lembut, pisang raja pilihan yang manis, disiram dengan vla sumsum gurih dan sirup DHT legendaris.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#F9FCF5] p-4 rounded-xl border border-green-100">
                <Star className="text-yellow-400 w-8 h-8 mb-2 fill-current" />
                <h4 className="font-bold text-[#2C3912]">Premium Quality</h4>
                <p className="text-sm text-gray-500">Pisang Raja Pilihan</p>
              </div>
              <div className="bg-[#F9FCF5] p-4 rounded-xl border border-green-100">
                <Heart className="text-red-400 w-8 h-8 mb-2 fill-current" />
                <h4 className="font-bold text-[#2C3912]">Made with Love</h4>
                <p className="text-sm text-gray-500">Resep Asli Keluarga</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default TentangKami;