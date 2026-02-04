"use client";
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Beranda = () => {
  const images = {
    utama: "/Image/pisangg.jpeg", 
  };

  return (
    <section id="beranda" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#F3F8EA]">
      {/* Background Blobs (Tetap ada tapi lebih soft) */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#D4E7B4] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
      <div className="absolute top-40 -left-20 w-72 h-72 bg-[#E8C4C4] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* KOLOM KIRI: TEKS */}
        <div className="space-y-6 order-2 md:order-1">
          <span className="inline-block px-4 py-1.5 bg-white text-[#4A5D23] rounded-full text-sm font-bold shadow-sm border border-green-100 mb-2">
            ✨ Kuliner Legendaris Makassar
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#2C3912] leading-tight">
            Segarnya <span className="text-[#8CAE68]">Tradisi</span> <br/>
            di Setiap Suapan
          </h1>
          <p className="text-lg text-[#5C6B45] max-w-md leading-relaxed">
            Nikmati kelembutan pisang ijo asli dengan paduan bubur sumsum gurih dan sirup manis khas ESJO.
          </p>
          <div className="flex gap-4 pt-4">
            <a href="#produk" className="bg-[#4A5D23] text-white px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2 group">
              Lihat Menu <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#lokasi" className="bg-white text-[#4A5D23] border-2 border-[#4A5D23]/10 px-8 py-4 rounded-full font-bold hover:bg-[#4A5D23]/5 transition-colors">
              Cek Lokasi
            </a>
          </div>
        </div>

        {/* KOLOM KANAN: GAMBAR UTAMA (SIMPLE & ELEGANT) */}
        <div className="relative order-1 md:order-2 flex justify-center items-center">
            
            {/* Efek Glow di belakang gambar */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#8CAE68] to-[#D4E7B4] rounded-[3rem] blur-2xl opacity-40 transform rotate-6 scale-95"></div>

            {/* Container Gambar Utama */}
            <div className="relative w-full max-w-md aspect-[4/5] md:aspect-square group">
                <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl transform rotate-3 transition-transform duration-500 group-hover:rotate-0 border-4 border-white overflow-hidden">
                   <img 
            src={images.utama} 
            alt="Es Pisang Ijo Esjo" 
            // GANTI 'object-center' DI BAWAH INI
            className="w-full h-full object-cover object-[50%_80%] transform transition-transform duration-700 group-hover:scale-105"
             />
                    
                    {/* Overlay Gradient halus di bawah agar tulisan jelas (Opsional) */}
                    <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Badge Simple "Premium Taste" atau Harga - Opsional */}
                <div className="absolute -bottom-6 -right-4 bg-white p-4 rounded-2xl shadow-xl animate-float-slow">
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2 rounded-full text-xl">🍌</div>
                        <div>
                            <p className="text-xs text-gray-500 font-bold uppercase">Original</p>
                            <p className="text-[#4A5D23] font-black text-lg">Sejak 2025</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Beranda;