"use client";
import React from "react";

const PHONE_NUMBER = "6285399492484";

const products = [
  {
    id: 1,
    name: "ESJO Original",
    price: "Rp 12.000,-",
    description: "Pisang ijo otentik dengan bubur sumsum lembut dan sirup merah khas.",
    tag: "Best Seller",
    color: "bg-[#8CAE68]",
    imageColor: "bg-green-100",
    image: "/Image/original.png",
  },
  {
    id: 2,
    name: "ESJO Andalanku",
    price: "Rp 17.000,-",
    description:
      "Versi spesial dengan tambahan Es Krim vanilla & Free Toping Keju melimpah.",
    tag: "Recommended",
    color: "bg-[#D64045]",
    imageColor: "bg-pink-100",
    image: "/Image/es.png",
  },
  {
    id: 3,
    name: "Extra Topping",
    price: "+ Rp 3.000,-",
    description: "Pilihan tambahan Keju parut atau Kacang sangrai gurih.",
    tag: "Add-on",
    color: "bg-[#E6AF2E]",
    imageColor: "bg-yellow-100",
    image: "/Image/toping.jpeg",
  },
];

const Produk = () => {
  return (
    <section id="produk" className="py-24 bg-[#4A5D23] relative">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 text-white">
          <h2 className="text-4xl font-black mb-4">Menu Spesial</h2>
          <p className="text-green-200 max-w-xl mx-auto">
            Pilih menu favoritmu dan rasakan sensasi dingin yang menyegarkan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item) => {
            const message = `Halo Admin ESJO, saya ingin memesan menu *${item.name}*. Apakah masih tersedia?`;
            const waUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
              message
            )}`;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-6 shadow-2xl hover:-translate-y-3 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden group border-4 border-white/10"
              >
                <div
                  className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full text-white ${
                    item.id === 2 ? "bg-red-500" : "bg-green-600"
                  }`}
                >
                  {item.tag}
                </div>

                <div
                  className={`w-40 h-40 rounded-full ${item.imageColor} mb-6 flex items-center justify-center shadow-inner relative group-hover:scale-110 transition-transform duration-500 overflow-hidden`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.style.display = "none";

                      const parent = img.parentElement;
                      if (parent) {
                        parent.innerHTML =
                          '<span style="font-size: 2.25rem;">🥣</span>';
                      }
                    }}
                  />
                </div>

                <h3 className="text-2xl font-black text-[#2C3912] mb-1">
                  {item.name}
                </h3>

                <div
                  className={`inline-block px-4 py-1 rounded-lg ${item.color} text-white font-bold text-lg mb-4 shadow-md`}
                >
                  {item.price}
                </div>

                <p className="text-gray-500 text-sm mb-6 flex-grow">
                  {item.description}
                </p>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl border-2 border-[#4A5D23] text-[#4A5D23] font-bold hover:bg-[#4A5D23] hover:text-white transition-colors block"
                >
                  Pesan Sekarang
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Produk;
