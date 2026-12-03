import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { weddingData } from './data/weddingData';
import WeddingAudioPlayer from './utils/audioPlayer';
import { CoverScreen } from './components/CoverScreen';
import { GununganHero } from './components/GununganHero';
import { LoadingScreen } from './components/LoadingScreen';
import {
  ClosingSection,
  CoupleSection,
  EventsSection,
  GallerySection,
  LoveStorySection,
  QuoteSection,
  RsvpAndWishesSection,
  WeddingGiftSection,
} from './components/InvitationSections';
import { FloatingControls } from './components/FloatingControls';
import {
  KawungMotif,
  PastelFloralGarden,
  SectionCornerFrames,
  WaterfallJogloScene,
} from './components/JavaneseOrnaments';

/**
 * Ambil nama tamu otomatis dari query URL: ?to=Budi+Santoso atau ?kepada=...
 */
function getGuestNameFromUrl() {
  if (typeof window === 'undefined') return 'Nama Tamu';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') || params.get('kepada') || params.get('tamu');
  if (!raw) return 'Nama Tamu';
  const cleaned = raw.trim().slice(0, 64);
  return cleaned || 'Nama Tamu';
}

export default function App() {
  const guestName = useMemo(() => getGuestNameFromUrl(), []);
  const preloadAssets = useMemo(
    () => [weddingData.images.jogloScene, weddingData.images.gebyokArch],
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [exitingCover, setExitingCover] = useState(false);
  const [animKey, setAnimKey] = useState(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const audioRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    audioRef.current = new WeddingAudioPlayer(weddingData.music.customAudioUrl);
    return () => {
      audioRef.current?.destroy();
    };
  }, []);

  // Track active section while scrolling for bottom navigation highlight
  useEffect(() => {
    if (!opened) return;
    const sectionIds = ['hero', 'mempelai', 'acara', 'galeri', 'rsvp'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [opened]);

  const handleOpenInvitation = async () => {
    setExitingCover(true);

    // Putar musik lembut secara otomatis saat tombol Buka Undangan diklik
    if (audioRef.current) {
      const playing = await audioRef.current.play();
      setIsMusicPlaying(playing);
    }

    window.setTimeout(() => {
      setOpened(true);
      setExitingCover(false);
      setAnimKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 360);
  };

  const handleToggleMusic = async () => {
    if (!audioRef.current) return;
    const playing = await audioRef.current.toggle();
    setIsMusicPlaying(playing);
  };

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setAnimKey((k) => k + 1);
    }, 400);
  };

  return (
    <>
      {isLoading && (
        <LoadingScreen
          couple={weddingData.couple}
          assetsToPreload={preloadAssets}
          onFinished={() => setIsLoading(false)}
        />
      )}

      <div
        className={`min-h-dvh w-full bg-[#3d2d24] lg:grid lg:grid-cols-[1fr_460px] ${
          isMotionPaused ? 'motion-paused' : ''
        }`}
      >
      {/* DESKTOP LEFT PANEL: Fixed Atmospheric Javanese Waterfall & Joglo Showcase */}
      <aside
        aria-label="Ringkasan Undangan"
        className="relative hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:items-center lg:justify-between lg:overflow-hidden lg:border-r lg:border-[#c8b29a]/25 lg:bg-[#3f2922] lg:p-12 lg:text-center lg:text-[#f6eee6]"
      >
        {/* Background enchanted waterfall & Joglo scene */}
        <div aria-hidden="true" className="absolute inset-0 opacity-45">
          <WaterfallJogloScene imageSrc={weddingData.images.jogloScene} />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2f221e]/78 via-[#452c25]/62 to-[#2a1a16]/88"
        />
        <SectionCornerFrames light={true} className="z-20 opacity-65" />

        {/* Top Kawung Badge */}
        <div className="relative z-10 flex flex-col items-center">
          <KawungMotif className="h-12 w-12 opacity-90" />
          <p className="mt-3 text-xs tracking-[0.34em] uppercase text-[#e9dac8]/90">
            Undangan Pernikahan Adat Jawa
          </p>
        </div>

        {/* Center Monogram & Details */}
        <div className="relative z-10 flex max-w-md flex-col items-center">
          <p className="font-serif text-sm tracking-[0.28em] uppercase text-[#e7d6c5]/90">
            The Wedding Of
          </p>
          <h2
            className="mt-2 text-6xl xl:text-7xl text-[#fff8f0] drop-shadow-md"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {weddingData.couple.firstShort} &amp; {weddingData.couple.secondShort}
          </h2>
          <p className="mt-4 font-serif text-xl tracking-[0.28em] text-[#ecdcc9]">
            {weddingData.date.displayDots}
          </p>
          <p className="mt-2 font-serif text-sm tracking-widest text-[#d9c5b2]">
            {weddingData.couple.hashtag}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-[#ebd9c8]/90">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c2ae]/35 bg-[#3d2d24]/60 px-4 py-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {weddingData.date.displayFull}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c2ae]/35 bg-[#3d2d24]/60 px-4 py-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {weddingData.city}
            </span>
          </div>

          <div className="mt-7 rounded-2xl border border-[#d6c2ae]/30 bg-[#36271f]/65 px-6 py-4 backdrop-blur-xs">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#d8c4b0]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="mt-1 font-serif text-xl font-medium text-[#fff8f0]">
              {guestName}
            </p>
          </div>
        </div>

        {/* Bottom Hint + High-Contrast Floral Accent */}
        <div className="relative z-30 mb-8 flex items-center gap-2 rounded-full border border-[#e7d3b6]/30 bg-[#261713]/85 px-4 py-1.5 text-xs text-[#f5eadc] shadow-lg backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#f0c774]" />
          <span>
            Tambahkan <code className="rounded bg-white/15 px-1.5 py-0.5 text-[#fffaf2]">?to=Nama+Tamu</code> di URL untuk personalisasi tamu
          </span>
        </div>
        <PastelFloralGarden className="absolute inset-x-0 -bottom-3 z-10 opacity-95" />
      </aside>

      {/* MAIN INVITATION STAGE (Full-bleed on mobile, exact 460px portrait column on desktop) */}
      <main
        ref={stageRef}
        className="relative mx-auto min-h-dvh w-full max-w-[460px] bg-[#7b6152] shadow-[0_0_60px_rgba(0,0,0,0.55)] lg:mx-0"
      >
        {!opened ? (
          <CoverScreen
            couple={weddingData.couple}
            jogloImage={weddingData.images.jogloScene}
            guestName={guestName}
            onOpen={handleOpenInvitation}
            isExiting={exitingCover}
          />
        ) : (
          <>
            <GununganHero
              couple={weddingData.couple}
              date={weddingData.date}
              jogloImage={weddingData.images.jogloScene}
              animKey={animKey}
              onScrollDown={() => handleNavigate('quote')}
            />

            <QuoteSection
              couple={weddingData.couple}
              quote={weddingData.quote}
              coverImage={weddingData.images.coverCouple}
            />

            <CoupleSection
              couple={weddingData.couple}
              greeting={weddingData.greeting}
              images={weddingData.images}
            />

            <EventsSection weddingData={weddingData} />

            <LoveStorySection loveStory={weddingData.loveStory} />

            <GallerySection
              gallery={weddingData.images.gallery}
              gebyokArch={weddingData.images.gebyokArch}
            />

            <WeddingGiftSection gifts={weddingData.gifts} />

            <RsvpAndWishesSection
              weddingData={weddingData}
              defaultGuestName={guestName}
            />

            <ClosingSection
              couple={weddingData.couple}
              onReplayIntro={handleReplayIntro}
            />

            <FloatingControls
              isMusicPlaying={isMusicPlaying}
              musicTitle={weddingData.music.title}
              onToggleMusic={handleToggleMusic}
              isMotionPaused={isMotionPaused}
              onToggleMotion={() => setIsMotionPaused((p) => !p)}
              activeSection={activeSection}
              onNavigate={handleNavigate}
            />
          </>
        )}
      </main>
    </div>
    </>
  );
}
