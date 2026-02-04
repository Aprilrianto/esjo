"use client";

import React from "react";
import { MapPin } from "lucide-react";

const Lokasi = () => {
  return (
    <section id="lokasi" className="py-20 bg-[#F3F8EA]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#2C3912] mb-8">
          Temukan Kami
        </h2>

        <div className="bg-white p-4 rounded-3xl shadow-xl border border-green-100 flex flex-col md:flex-row overflow-hidden">
          
          {/* Google Maps */}
          <div className="w-full md:w-2/3 h-64 md:h-80 rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.663266202753!2d119.88696451871756!3d-0.8996103997956266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d8bef0046c37943%3A0x4542938e2947d267!2sEsjo*21%20Pisang%20Ijo%20Es%20Krim!5e0!3m2!1sid!2sid!4v1770220657315!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
                allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            ></iframe>
          </div>

          {/* Info Lokasi */}
          <div className="w-full md:w-1/3 p-8 flex flex-col justify-center text-left">
            <h3 className="font-bold text-xl text-[#2C3912] mb-2">
              Outlet Utama
            </h3>

            <p className="text-gray-600 mb-6 text-sm">
              Datang dan nikmati suasana santai sambil menyantap pisang ijo segar.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  🕒
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold">
                    Senin - Sabtu
                  </p>
                  <p className="text-sm font-semibold text-[#2C3912]">
                    10:00 - 18.00 WIB
                  </p>
                </div>
                <br />
                <div>
                  <p className="text-xs text-gray-500 font-bold">
                    Minggu
                  </p>
                  <p className="text-sm font-semibold text-[#2C3912]">
                    07.00 - 12.00 WIB
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol Google Maps */}
            <a
              href="https://maps.app.goo.gl/kyo7QVXiyukxeiN56"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#4A5D23] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#364419] transition"
            >
              <MapPin size={18} />
              Buka di Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lokasi;
