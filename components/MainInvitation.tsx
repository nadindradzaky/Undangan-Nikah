"use client";

import { useState, useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

interface Comment {
  name: string;
  presence: string;
  text: string;
}

export default function MainInvitation() {
  const [comments, setComments] = useState<Comment[]>([
    { name: "Ari Setiawan", presence: "Hadir", text: "Selamat menempuh hidup baru Caca & Imam! Semoga menjadi keluarga yang Sakinah, Mawaddah, Warahmah." },
    { name: "Dina & Arul", presence: "Hadir", text: "Happy wedding! Semoga bahagia selalu sampai maut memisahkan." }
  ]);

  const [form, setForm] = useState({ name: "", presence: "Hadir", text: "" });
  const [brideSrc, setBrideSrc] = useState("/image/bride.jpeg");
  const [groomSrc, setGroomSrc] = useState("/image/groom.jpeg");
  const [isGrayscale, setIsGrayscale] = useState(false);
  
  const coverSectionRef = useRef<HTMLDivElement>(null);
  const quoteSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const autoScrollTimer = setTimeout(() => {
      quoteSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1500);

    return () => clearTimeout(autoScrollTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (coverSectionRef.current) {
        const rect = coverSectionRef.current.getBoundingClientRect();
        setIsGrayscale(rect.top < -50);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.text) return alert("Mohon isi nama dan ucapan Anda");
    setComments([form, ...comments]);
    setForm({ name: "", presence: "Hadir", text: "" });
  };

  const openGoogleMaps = () => {
    window.open("https://maps.google.com/?q=Cafe+Keboon+Tanjungpinang", "_blank");
  };

  return (
    <div className="min-h-screen bg-[#F5F5DC] text-[#4A5D3B] pb-12 max-w-md mx-auto shadow-2xl relative bg-opacity-95">
      
      {/* SEKSI 0: SAMPUL DEPAN / HERO COVER */}
      <section 
        ref={coverSectionRef}
        className="min-h-screen flex flex-col items-center justify-center bg-[#2d4320] relative overflow-hidden"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-screen relative"
        >
          <img 
            src="/image/cover.png" 
            alt="The Wedding of Caca & Imam Cover" 
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/cover-placeholder.svg'; }}
            className={`w-full h-full object-cover object-center transition-all duration-[1000ms] ease-in-out ${
              isGrayscale ? "grayscale contrast-125" : "grayscale-0"
            }`}
          />
          
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#722F37] to-transparent pointer-events-none" />
        </motion.div>
      </section>

      {/* SEKSI 1: QUOTE */}
      <section 
        ref={quoteSectionRef}
        className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#722F37] text-white"
      >
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInUp} 
          className="w-full border border-white/20 p-6 md:p-8 rounded-2xl backdrop-blur-sm"
        >
          <p className="italic text-sm md:text-base leading-relaxed">
            "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya..."
          </p>
          <span className="block mt-4 text-xs font-semibold tracking-wider">Q.S. Ar-Rum: 21</span>
        </motion.div>
      </section>

      {/* SEKSI 2: PROFIL MEMPELAI */}
      <section 
        className="relative py-16 px-6 text-center bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/image/bg-garden.jpeg')" }}
      >
        <div className="absolute inset-0 bg-[#87A96B]/85 backdrop-blur-[1px] pointer-events-none" />

        <div className="relative z-10 space-y-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl font-serif text-[#722F37] font-bold mb-1.5">Mempelai</h2>
            <p className="text-xs text-white/90 px-4">Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan</p>
          </motion.div>

          {/* Mempelai Wanita - Caca */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeInUp} 
            className="p-5 bg-white/95 rounded-2xl shadow-lg border border-white/40 w-full max-w-[280px] mx-auto backdrop-blur-sm"
          >
            <div className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-[#722F37]/20 overflow-hidden shadow-inner bg-gray-100 relative">
              <img 
                src={brideSrc} 
                alt="Foto Caca" 
                onError={() => setBrideSrc("/image/bride.jpg")} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="font-bold text-lg text-[#722F37] font-serif">Caca</h3>
            <p className="text-xs text-gray-500 mt-1">Putri dari Bapak & Ibu ...</p>
          </motion.div>

          <motion.p initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-2xl font-serif italic text-white">&</motion.p>

          {/* Mempelai Pria - Imam */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeInUp} 
            className="p-5 bg-white/95 rounded-2xl shadow-lg border border-white/40 w-full max-w-[280px] mx-auto backdrop-blur-sm"
          >
            <div className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-[#722F37]/20 overflow-hidden shadow-inner bg-gray-100 relative">
              <img 
                src={groomSrc} 
                alt="Foto Imam" 
                onError={() => setGroomSrc("/image/groom.jpg")} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="font-bold text-lg text-[#722F37] font-serif">Imam</h3>
            <p className="text-xs text-gray-500 mt-1">Putra dari Bapak & Ibu ...</p>
          </motion.div>
        </div>
      </section>

      {/* SEKSI 3: ACARA & LOKASI */}
      <section className="py-14 px-6 space-y-8 text-center bg-white border-y border-[#87A96B]/20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="text-2xl font-serif text-[#722F37] font-bold mb-1">Waktu & Tempat Acara</h2>
          <p className="text-xs text-gray-500 px-2">Dengan memohon rahmat Allah, kami mengundang Anda untuk hadir</p>
        </motion.div>

        <div className="space-y-4 w-full max-w-[340px] mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100/80 space-y-2.5 text-center"
          >
            <h3 className="text-lg font-serif font-bold text-[#722F37] border-b pb-1.5 border-gray-100">Akad Nikah</h3>
            <div className="text-xs space-y-0.5 text-gray-600">
              <p className="font-semibold text-[#4A5D3B] text-sm">Sabtu, 1 Agustus 2026</p>
              <p>Pukul 08.00 - 10.00 WIB</p>
              <p className="pt-1.5 font-medium text-gray-700">Masjid </p>
              <p className="text-[10px] text-gray-400">Tanjungpinang, Kepulauan Riau</p>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100/80 space-y-2.5 text-center"
          >
            <h3 className="text-lg font-serif font-bold text-[#722F37] border-b pb-1.5 border-gray-100">Resepsi</h3>
            <div className="text-xs space-y-0.5 text-gray-600">
              <p className="font-semibold text-[#4A5D3B] text-sm">Sabtu, 1 Agustus 2026</p>
              <p>Pukul 11.00 WIB - Selesai</p>
              <p className="pt-1.5 font-medium text-gray-700">Cafe Keboon Tanjungpinang</p>
              <p className="text-[10px] text-gray-400">Tanjungpinang, Kepulauan Riau</p>
            </div>
          </motion.div>
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <button 
            onClick={openGoogleMaps}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#722F37] text-white rounded-full text-xs font-medium shadow-md hover:bg-[#59242a] active:scale-95 transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span>Buka Google Maps</span>
          </button>
        </motion.div>
      </section>

      {/* SEKSI 4: RSVP & UCAPAN */}
<section 
  className="
    py-12 px-5 
    max-w-[340px] 
    mx-auto 
    bg-white 
    rounded-3xl 
    shadow-md 
    border border-gray-100 
    text-center 
    mt-6
  "
>

  <h2 className="
    font-serif 
    text-xl 
    text-[#722F37] 
    font-bold 
    mb-4
  ">
    RSVP & Ucapan
  </h2>


  <form 
    className="space-y-3.5 text-left"
    onSubmit={handleSubmit}
  >

    <div>
      <label className="
        block text-[10px] 
        font-semibold uppercase 
        mb-1 tracking-wider 
        text-gray-400
      ">
        Nama
      </label>

      <input 
        type="text"
        value={form.name}
        onChange={(e)=>setForm({
          ...form,
          name:e.target.value
        })}
        placeholder="Nama Lengkap"
        className="
          w-full border border-gray-200 
          rounded-lg p-2 text-xs
          focus:outline-none
          focus:border-[#722F37]
        "
      />
    </div>



    <div>
      <label className="
        block text-[10px] 
        font-semibold uppercase 
        mb-1 tracking-wider 
        text-gray-400
      ">
        Kehadiran
      </label>

      <select
        value={form.presence}
        onChange={(e)=>setForm({
          ...form,
          presence:e.target.value
        })}
        className="
          w-full border border-gray-200 
          rounded-lg p-2 text-xs bg-white
        "
      >
        <option>Hadir</option>
        <option>Tidak Hadir</option>
      </select>

    </div>




    <div>

      <label className="
        block text-[10px] 
        font-semibold uppercase 
        mb-1 tracking-wider 
        text-gray-400
      ">
        Ucapan
      </label>


      <textarea
        rows={3}
        value={form.text}
        onChange={(e)=>setForm({
          ...form,
          text:e.target.value
        })}
        placeholder="Tulis doa restu Anda..."
        className="
          w-full border border-gray-200
          rounded-lg p-2 text-xs
        "
      />

    </div>




    <button
      type="submit"
      className="
        w-full py-2 
        bg-[#722F37]
        text-white
        text-xs
        font-medium
        rounded-lg
      "
    >
      Kirim Ucapan
    </button>


  </form>


</section>


</div>
);
}
