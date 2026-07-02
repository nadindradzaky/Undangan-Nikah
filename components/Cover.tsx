"use client";

import { motion } from "framer-motion";

interface CoverProps {
  onOpen: () => void;
}

export default function Cover({ onOpen }: CoverProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F5DC] p-4 text-center select-none">
      
      {/* Bingkai Atas Luar */}
      <div className="absolute top-4 left-4 right-4 h-12 border-t-2 border-x-2 border-[#722F37] rounded-t-xl opacity-40 z-20 pointer-events-none" />

      {/* Konten Utama Box */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative flex flex-col items-center justify-center border-4 border-double border-[#87A96B] p-8 rounded-2xl shadow-xl max-w-sm w-full tracking-wide aspect-[3/4] overflow-hidden bg-white"
      >
        {/* Menggunakan tag <img> standar HTML agar mengabaikan error validasi Next.js */}
        <img 
          src="/image/bg-garden.jpeg" 
          alt="Wedding Background"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Lapisan Transparan (Overlay) */}
        <div className="absolute inset-0 bg-white/75 backdrop-blur-[0.5px] pointer-events-none z-10" />

        {/* Konten Di Dalam Card */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <p className="text-sm tracking-widest text-[#4A5D3B] uppercase mb-2">The Wedding of</p>
          
          {/* Nama Pasangan */}
          <h1 className="text-4xl font-serif text-[#722F37] my-4 font-bold tracking-wide">Caca & Imam</h1>
          
          <p className="text-xs text-gray-500 tracking-wide mb-8">Dear Family & Friends</p>

          {/* Tombol Buka Undangan */}
          <button
            onClick={onOpen}
            className="px-6 py-2.5 bg-[#722F37] text-white font-medium rounded-full text-sm shadow-md hover:bg-[#59242a] active:scale-95 transition-all tracking-wider uppercase"
          >
            Buka Undangan
          </button>
        </div>
      </motion.div>

      {/* Bingkai Bawah Luar */}
      <div className="absolute bottom-4 left-4 right-4 h-12 border-b-2 border-x-2 border-[#722F37] rounded-b-xl opacity-40 z-20 pointer-events-none" />
    </div>
  );
}