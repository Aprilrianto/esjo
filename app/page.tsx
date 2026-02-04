"use client"
import Navbar from './Components/Navbar';
import Beranda from './Pages/Hero'; 
import TentangKami from './Pages/TentangKami';
import Produk from './Pages/Produk';
import Lokasi from './Pages/Lokasi';
import Footer from './Components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-800 bg-[#F3F8EA] selection:bg-[#8CAE68] selection:text-white">
      {/* Global CSS for custom animations that Tailwind standard doesn't cover seamlessly */}
      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 6s ease-in-out 2s infinite;
        }
        .animate-float-slow {
          animation: float 8s ease-in-out 1s infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Navbar />
      <main>
        <Beranda />
        <TentangKami />
        <Produk />
        <Lokasi />
      </main>
      <Footer />
    </div>
  );
}