"use client";

import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Cover from "@/components/Cover";
import MainInvitation from "@/components/MainInvitation";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Autoplay dicegah oleh browser, audio memerlukan interaksi penuh.", err);
      });
    }
  };

  return (
    <main className="relative overflow-x-hidden max-w-md mx-auto bg-white min-h-screen shadow-2xl">
      {/* Element Audio Global */}
      <audio ref={audioRef} src="/audio/wedding-song.mp3" loop />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <Cover key="cover" onOpen={handleOpenInvitation} />
        ) : (
          <MainInvitation key="invitation" />
        )}
      </AnimatePresence>
    </main>
  );
}