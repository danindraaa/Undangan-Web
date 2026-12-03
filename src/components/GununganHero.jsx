import React, { useEffect, useState } from 'react';
import {
  AmberButterflies,
  ForestCanopyCurtains,
  KawungMotif,
  PastelFloralGarden,
  PayungAgungPair,
  WaterfallJogloScene,
} from './JavaneseOrnaments';

/**
 * Cinematic Enchanted Forest -> Waterfall & Rumah Joglo Hero (Frames 00:00 -> 00:16)
 * 1. Tirai pohon sepia rimbun terbuka dramatis ke kiri, kanan & bawah (parallax curtain)
 * 2. Kamera mundur perlahan (pullback) memperlihatkan Air Terjun bertingkat & Rumah Joglo ukir
 * 3. Payung Agung keraton Jawa naik di sisi kiri & kanan + Taman Bunga Pastel ungu-pink di bawah
 * 4. Motif Batik Kawung putih bercahaya & kupu-kupu amber beterbangan
 * 5. Judul "The Wedding of / Viona & Vicky" muncul lembut dari kabut bercahaya (blur -> fokus)
 */
export function GununganHero({ couple, date, jogloImage, animKey, onScrollDown }) {
  const [curtainDone, setCurtainDone] = useState(false);

  useEffect(() => {
    setCurtainDone(false);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCurtainDone(true);
      return;
    }
    const timer = window.setTimeout(() => setCurtainDone(true), 2350);
    return () => window.clearTimeout(timer);
  }, [animKey]);

  return (
    <section
      id="hero"
      aria-label="Pembukaan Undangan Air Terjun dan Rumah Joglo"
      className="relative flex min-h-dvh w-full flex-col items-center justify-start overflow-hidden bg-[#cfd9d8]"
    >
      {/* Layer 1: Enchanted Waterfall & Rumah Joglo Panorama with Smooth Camera Pullback */}
      <div
        key={`panorama-${animKey}`}
        className="animate-panorama-pullback absolute inset-0 z-0 origin-center"
      >
        <WaterfallJogloScene imageSrc={jogloImage} />
      </div>

      {/* Layer 2: Floating Glowing White Batik Kawung Snow/Star Motifs (frames 00:02 - 00:15) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
      >
        <KawungMotif
          className="animate-kawung-glow absolute top-[18%] left-[12%] h-10 w-10"
          style={{ '--dur': '7.4s', '--delay': '0.6s' }}
        />
        <KawungMotif
          className="animate-kawung-glow absolute top-[24%] right-[11%] h-11 w-11"
          style={{ '--dur': '8.2s', '--delay': '1.2s' }}
        />
        <KawungMotif
          className="animate-kawung-glow absolute top-[41%] left-[18%] h-12 w-12"
          style={{ '--dur': '6.8s', '--delay': '1.8s' }}
        />
        <KawungMotif
          className="animate-kawung-glow absolute top-[39%] right-[16%] h-9 w-9"
          style={{ '--dur': '7.8s', '--delay': '0.9s' }}
        />
        <KawungMotif
          className="animate-kawung-glow absolute top-[54%] left-[44%] h-8 w-8 opacity-75"
          style={{ '--dur': '8.6s', '--delay': '2.2s' }}
        />
      </div>

      {/* Layer 3: Luminous Soft Mist Bloom behind Title so Script Stays Crisp (frame 00:06 - 00:15) */}
      <div
        key={`glow-${animKey}`}
        aria-hidden="true"
        className="animate-mist-glow pointer-events-none absolute inset-x-4 top-[19%] z-20 mx-auto h-72 max-w-[360px] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(252,247,240,0.82) 0%, rgba(246,238,228,0.52) 48%, rgba(246,238,228,0) 76%)',
        }}
      />

      {/* Layer 4: Ethereal Blur-to-Focus Wedding Title ("The Wedding of / Viona & Vicky") */}
      <div
        key={`title-${animKey}`}
        className="relative z-30 mt-[24vh] flex flex-col items-center px-6 text-center"
      >
        <p
          className="animate-mist-title font-serif text-lg sm:text-xl tracking-[0.14em] text-[#4e3129]"
          style={{ '--delay': '1.85s' }}
        >
          The Wedding of
        </p>

        <h2
          className="animate-mist-title mt-1.5 flex flex-col items-center leading-[0.88] text-[#472522] drop-shadow-[0_2px_12px_rgba(255,250,244,0.95)]"
          style={{ fontFamily: 'var(--font-script)', '--delay': '2.15s' }}
        >
          <span className="text-[4.25rem] sm:text-[4.8rem]">{couple.firstShort}</span>
          <span className="my-1 font-serif text-2xl sm:text-3xl italic font-normal text-[#653c34]">
            &amp;
          </span>
          <span className="text-[4.25rem] sm:text-[4.8rem]">{couple.secondShort}</span>
        </h2>

        <p
          className="animate-mist-title mt-4 rounded-full border border-[#8e6d5b]/35 bg-[#f8f2ea]/78 px-4 py-1 font-serif text-sm sm:text-base font-medium tracking-[0.24em] text-[#4b2d26] shadow-xs backdrop-blur-[2px]"
          style={{ '--delay': '2.45s' }}
        >
          {date.displayDots}
        </p>

        {/* Scroll Down Cue */}
        <button
          type="button"
          onClick={onScrollDown}
          aria-label="Gulir ke isi undangan"
          className="animate-mist-title mt-4 flex h-10 w-6 cursor-pointer items-start justify-center rounded-full border border-[#5a3930]/75 bg-[#faf4ec]/70 p-1 shadow-xs transition hover:bg-[#faf4ec]"
          style={{ '--delay': '2.65s' }}
        >
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-[#4c2d26]" />
        </button>
      </div>

      {/* Layer 5: Royal Javanese Tiered Umbrellas (Payung Agung) Rising Left & Right */}
      <PayungAgungPair key={`payung-${animKey}`} animate={true} />

      {/* Layer 6: Fluttering Golden-Amber Butterflies */}
      <AmberButterflies />

      {/* Layer 7: Lush Pastel Watercolor Floral Garden Rising Along Bottom Edge */}
      <PastelFloralGarden
        key={`garden-${animKey}`}
        animateRise={true}
        className="absolute inset-x-0 -bottom-2 z-35"
      />

      {/* Layer 8: Parting Sepia Forest Tree Curtains (runs 00:00 -> 00:02 on open!) */}
      {!curtainDone && <ForestCanopyCurtains key={`curtain-${animKey}`} mode="parting" />}
    </section>
  );
}
