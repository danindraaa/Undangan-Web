import React from 'react';
import {
  Calendar,
  Heart,
  Home,
  Image as ImageIcon,
  MessageSquareHeart,
} from 'lucide-react';

/**
 * Sleek Bottom Navigation Pill
 */
export function FloatingControls({ activeSection, onNavigate }) {
  const navItems = [
    { id: 'hero', label: 'Beranda', icon: Home },
    { id: 'mempelai', label: 'Mempelai', icon: Heart },
    { id: 'acara', label: 'Acara', icon: Calendar },
    { id: 'galeri', label: 'Galeri', icon: ImageIcon },
    { id: 'rsvp', label: 'RSVP', icon: MessageSquareHeart },
  ];

  return (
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
  );
}
