import React from 'react';
import {
  Calendar,
  Disc3,
  Heart,
  Home,
  Image as ImageIcon,
  MessageSquareHeart,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';

/**
 * Floating Music Disc (matches video's bottom-right golden disc),
 * Motion Pause Control (WCAG 2.2.2), and Mobile-Friendly Section Nav Pill
 */
export function FloatingControls({
  isMusicPlaying,
  musicTitle = 'Musik Latar',
  onToggleMusic,
  isMotionPaused,
  onToggleMotion,
  activeSection,
  onNavigate,
}) {
  const navItems = [
    { id: 'hero', label: 'Beranda', icon: Home },
    { id: 'mempelai', label: 'Mempelai', icon: Heart },
    { id: 'acara', label: 'Acara', icon: Calendar },
    { id: 'galeri', label: 'Galeri', icon: ImageIcon },
    { id: 'rsvp', label: 'RSVP', icon: MessageSquareHeart },
  ];

  return (
    <>
      {/* Bottom-Right Golden Music Disc & Motion Control (fixed within viewport) */}
      <div className="fixed right-4 bottom-20 z-50 flex flex-col items-center gap-2.5 sm:right-6">
        <button
          type="button"
          onClick={onToggleMotion}
          aria-label={isMotionPaused ? 'Aktifkan animasi dekoratif' : 'Jeda animasi dekoratif'}
          title={isMotionPaused ? 'Aktifkan animasi' : 'Jeda animasi'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e6d4be]/60 bg-[#4b372b]/85 text-[#f6ede3] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#3d2d24]"
        >
          {isMotionPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? `Jeda musik: ${musicTitle}` : `Putar musik: ${musicTitle}`}
          title={`${isMusicPlaying ? 'Jeda' : 'Putar'}: ${musicTitle}`}
          className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-[#f3e5cc] bg-gradient-to-br from-[#dfc79e] to-[#b59469] text-[#453124] shadow-[0_8px_22px_rgba(32,20,14,0.45)] transition hover:scale-105"
        >
          <Disc3
            className={`h-6 w-6 ${
              isMusicPlaying && !isMotionPaused ? 'animate-disc-spin' : ''
            }`}
          />
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#4a362a] text-[#f7efe6] shadow"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-2.5 w-2.5" />
            ) : (
              <VolumeX className="h-2.5 w-2.5" />
            )}
          </span>
        </button>
      </div>

      {/* Sleek Bottom Navigation Pill */}
      <nav
        aria-label="Navigasi Seksi Undangan"
        className="fixed bottom-3.5 left-1/2 z-40 -translate-x-1/2 lg:left-auto lg:right-[230px] lg:translate-x-1/2"
      >
        <ul className="flex items-center gap-1 rounded-full border border-[#d6c2ae]/45 bg-[#3d2d24]/92 px-2 py-1.5 shadow-[0_12px_30px_rgba(24,15,10,0.45)] backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-[#ece3d8] text-[#4a372b]'
                      : 'text-[#e8d9ca]/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
