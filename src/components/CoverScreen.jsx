import React from 'react';
import { MailOpen } from 'lucide-react';
import {
  AmberButterflies,
  ForestCanopyCurtains,
  KawungMotif,
  PastelFloralGarden,
  WaterfallJogloScene,
} from './JavaneseOrnaments';

/**
 * Cover Screen — Enchanted Sepia Forest Canopy (Frame 00:00)
 * Kanopi pohon beringin sepia rimbun yang sedikit mengintipkan langit biru & air terjun di tengah.
 * Saat "Buka Undangan" diklik, tirai pohon langsung terbuka lebar ke kiri, kanan, dan bawah!
 */
export function CoverScreen({ couple, jogloImage, guestName, onOpen, isExiting }) {
  return (
    <section
      aria-label="Sampul Undangan Pernikahan"
      className={`relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden bg-[#7b6152] transition-opacity duration-500 ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Background: Enchanted Waterfall & Joglo zoomed in behind the forest canopy */}
      <div aria-hidden="true" className="absolute inset-0 z-0 scale-[1.28] translate-y-4">
        <WaterfallJogloScene imageSrc={jogloImage} />
        <div className="absolute inset-0 bg-[#3a261f]/25" />
      </div>

      {/* Dense Foreground Sepia Trees (Frame 00:00) */}
      <ForestCanopyCurtains mode="cover" />

      {/* Soft Floating Butterflies */}
      <AmberButterflies />

      {/* Center Luminous Mist Card inside the Forest Opening */}
      <div className="relative z-50 flex w-full flex-1 flex-col items-center justify-center px-6 pt-16 pb-28 text-center">
        <div className="relative w-full max-w-[330px] rounded-[36px] border border-[#f5e9da]/60 bg-[#f6efe5]/84 px-7 py-10 text-[#482b26] shadow-[0_24px_60px_rgba(32,19,14,0.42)] backdrop-blur-md">
          <div className="flex justify-center">
            <KawungMotif variant="dark" className="h-9 w-9 opacity-80" />
          </div>

          <p className="mt-3 font-serif text-base tracking-[0.16em] text-[#5e3d34]">
            The Wedding of
          </p>

          <h1
            className="mt-2 flex flex-col items-center leading-[0.95] text-[#4a2623] drop-shadow-[0_2px_8px_rgba(255,248,238,0.8)]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            <span className="text-[3.5rem] sm:text-[3.9rem]">{couple.firstShort}</span>
            <span className="my-0.5 font-serif text-2xl italic text-[#7a5046]">&amp;</span>
            <span className="text-[3.5rem] sm:text-[3.9rem]">{couple.secondShort}</span>
          </h1>

          <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#9c7864] to-transparent" />

          {/* Dynamic Guest Name */}
          <div className="space-y-1">
            <p className="font-serif text-xs sm:text-sm tracking-wide text-[#6b4b41]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#3f231e]">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="group mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d6b685]/70 bg-gradient-to-r from-[#4f3029] via-[#603b32] to-[#4f3029] px-6 py-3 text-sm font-medium tracking-wide text-[#fbf4eb] shadow-[0_10px_26px_rgba(45,25,20,0.36)] transition duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
          >
            <MailOpen className="h-4 w-4 text-[#e7ca96] transition-transform duration-300 group-hover:scale-110" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* Bottom Pastel Botanical Floral Garden Accent */}
      <PastelFloralGarden className="absolute inset-x-0 -bottom-2 z-50 opacity-95" />
    </section>
  );
}
