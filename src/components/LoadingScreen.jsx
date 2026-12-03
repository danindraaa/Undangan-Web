import React, { useEffect, useState } from 'react';
import {
  BatikPatternBackdrop,
  GununganCrest,
  KawungMotif,
  SectionCornerFrames,
} from './JavaneseOrnaments';

/**
 * Luxury Javanese Loading Screen
 * Mem-preload font & aset ilustrasi utama sembari menampilkan animasi Gunungan,
 * cincin Batik Kawung berputar, monogram V & V, dan progress bar emas halus.
 */
export function LoadingScreen({ couple, assetsToPreload = [], onFinished }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const minDuration = 1650;
    const startTime = performance.now();

    // Preload aset gambar & font secara paralel
    const preloadImages = assetsToPreload
      .filter(Boolean)
      .map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
          })
      );

    const fontsReady =
      typeof document !== 'undefined' && document.fonts
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    let assetsLoaded = false;
    Promise.all([...preloadImages, fontsReady]).then(() => {
      assetsLoaded = true;
    });

    // Animasi angka & progress bar mulus dari 0 -> 100%
    let frameId;
    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeRatio = Math.min(elapsed / minDuration, 1);
      // Tahan maksimal di 92% jika aset masih loading, lalu meluncur ke 100% saat siap
      const target = assetsLoaded ? Math.round(timeRatio * 100) : Math.min(Math.round(timeRatio * 92), 92);
      setProgress((prev) => (target > prev ? target : prev));

      if (timeRatio >= 1 && assetsLoaded) {
        setProgress(100);
        window.setTimeout(() => {
          if (cancelled) return;
          setFadingOut(true);
          window.setTimeout(() => {
            if (!cancelled) onFinished?.();
          }, 550);
        }, 180);
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    // Failsafe maksimum 4 detik agar tidak pernah macet
    const safetyTimer = window.setTimeout(() => {
      assetsLoaded = true;
    }, 3600);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(safetyTimer);
    };
  }, [assetsToPreload, onFinished]);

  const initialFirst = couple.firstShort?.[0] || 'V';
  const initialSecond = couple.secondShort?.[0] || 'V';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat undangan pernikahan"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2b1c17] via-[#3c2720] to-[#261813] px-6 text-center text-[#f7efe6] transition-all duration-500 ease-out ${
        fadingOut ? 'pointer-events-none scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle Batik Kawung Watermark & 4 Javanese Gold Corners */}
      <BatikPatternBackdrop light={true} className="opacity-[0.12]" />
      <SectionCornerFrames light={true} className="opacity-75" />

      {/* Warm Soft Center Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(226,191,134,0.6) 0%, rgba(111,150,156,0.22) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-xs flex-col items-center">
        {/* Top Gunungan Crown */}
        <GununganCrest light={true} className="mb-3 opacity-90" />

        {/* Spinning Ornate Ring + Monogram */}
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* Outer slow spinning dashed gold ring */}
          <svg
            viewBox="0 0 160 160"
            aria-hidden="true"
            className="animate-disc-spin absolute inset-0 h-full w-full"
            style={{ animationDuration: '18s' }}
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="#e5c592"
              strokeWidth="1"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            <circle cx="80" cy="6" r="3" fill="#f3dcb2" />
            <circle cx="80" cy="154" r="3" fill="#f3dcb2" />
            <circle cx="6" cy="80" r="3" fill="#f3dcb2" />
            <circle cx="154" cy="80" r="3" fill="#f3dcb2" />
          </svg>

          {/* Inner static solid rim */}
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#e5c592]/55 bg-[#2e1e18]/80 shadow-[0_0_30px_rgba(229,197,146,0.18)] backdrop-blur-xs">
            <span
              className="text-4xl text-[#fdf3e1] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {initialFirst} &amp; {initialSecond}
            </span>
          </div>
        </div>

        {/* Couple Name */}
        <p className="mt-5 font-serif text-xs tracking-[0.34em] uppercase text-[#e7d1ae]/85">
          The Wedding of
        </p>
        <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium tracking-[0.12em] text-[#fff8ee]">
          {couple.firstShort} &amp; {couple.secondShort}
        </h1>

        {/* Golden Silk Progress Bar */}
        <div className="mt-7 w-full max-w-[230px]">
          <div className="h-1.5 w-full overflow-hidden rounded-full border border-[#e5c592]/30 bg-[#1e130f]/80 p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b88f57] via-[#f2d6a2] to-[#d9ae6d] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#dec6a4]/85">
            <span className="inline-flex items-center gap-1.5">
              <KawungMotif className="h-3.5 w-3.5 opacity-80" />
              <span>Memuat Undangan</span>
            </span>
            <span className="font-serif text-xs font-semibold tabular-nums text-[#f7e7cc]">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
