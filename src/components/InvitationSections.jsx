import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Gift,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  AmberButterflies,
  BatikPatternBackdrop,
  BatikSideBorder,
  FiligreeDivider,
  GununganCrest,
  KawungMotif,
  PastelFloralGarden,
  PortraitWithFallback,
  SectionCornerFrames,
} from './JavaneseOrnaments';
import { RevealSection } from './RevealSection';

/**
 * Helper: Buat URL Google Calendar
 */
function buildGoogleCalendarUrl(weddingData) {
  const toGCalDate = (iso) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Pernikahan ${weddingData.couple.firstShort} & ${weddingData.couple.secondShort}`,
    dates: `${toGCalDate(weddingData.date.isoStart)}/${toGCalDate(weddingData.date.isoEnd)}`,
    details: `Mengundang Bapak/Ibu/Saudara/i menghadiri acara pernikahan ${weddingData.couple.brideFull} & ${weddingData.couple.groomFull}. ${weddingData.couple.hashtag}`,
    location: `${weddingData.events[0].venue} - ${weddingData.events[0].mapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * SECTION 2: Quote & Arched Couple Portrait (Frames 00:15 - 00:23)
 */
export function QuoteSection({ couple, quote, coverImage }) {
  return (
    <section
      id="quote"
      aria-label="Kutipan Pernikahan"
      className="relative overflow-clip bg-gradient-to-b from-[#4f392d] via-[#5c4437] to-[#4a3428] pt-14 pb-32 text-center text-[#f4ebe1]"
    >
      {/* Ornate Batik Watermark, 4 Gold Javanese Corner Filigree & Side Trim */}
      <BatikPatternBackdrop light={true} />
      <BatikSideBorder side="left" light={true} />
      <BatikSideBorder side="right" light={true} />
      <SectionCornerFrames light={true} />

      {/* Subtle Floating Kawung Sparkles */}
      <KawungMotif
        aria-hidden="true"
        className="animate-kawung-glow pointer-events-none absolute top-12 left-7 h-8 w-8 opacity-45"
        style={{ '--dur': '7s' }}
      />
      <KawungMotif
        aria-hidden="true"
        className="animate-kawung-glow pointer-events-none absolute top-20 right-7 h-9 w-9 opacity-45"
        style={{ '--dur': '8.2s', '--delay': '1.2s' }}
      />

      <div className="relative z-10 mx-auto flex max-w-sm flex-col items-center px-7">
        <RevealSection variant="up">
          <GununganCrest light={true} className="mb-4" />
        </RevealSection>

        {/* Arched Ornate-Rimmed Couple Crest / Portrait */}
        <RevealSection variant="zoom" delay={80}>
          <div className="relative h-80 w-64 sm:h-88 sm:w-72 rounded-t-[160px] rounded-b-[130px] border-2 border-[#e3c699]/60 bg-[#3a271f] p-2 shadow-[0_22px_50px_rgba(24,14,10,0.5)]">
            <div className="h-full w-full overflow-hidden rounded-t-[152px] rounded-b-[122px] border border-[#e3c699]/35">
              <PortraitWithFallback
                src={coverImage}
                variant="couple"
                alt={`Potret ${couple.firstShort} dan ${couple.secondShort}`}
              />
            </div>
          </div>
        </RevealSection>

        {/* Quran Quote (Q.S Ar-Rum : 21) */}
        <RevealSection variant="up" delay={140} className="mt-8">
          <blockquote className="font-serif text-base sm:text-[1.06rem] leading-relaxed text-[#f6eee5]/95">
            &ldquo;{quote.text}&rdquo;
          </blockquote>

          <p className="mt-4 font-serif text-sm sm:text-base font-medium tracking-widest text-[#ebd4b2]">
            {quote.source}
          </p>

          <FiligreeDivider light={true} className="mt-5" />
        </RevealSection>
      </div>

      {/* Bottom Seamless Fine-Art Orchid & Jasmine Garland */}
      <PastelFloralGarden className="absolute inset-x-0 -bottom-2 z-20" />
    </section>
  );
}

/**
 * SECTION 3: Greeting & Bride/Groom Profiles framed by Carved Gebyok
 */
export function CoupleSection({ couple, greeting, images }) {
  const profiles = [
    {
      role: 'Mempelai Wanita',
      name: couple.brideFull,
      parents: couple.brideParents,
      ig: couple.brideInstagram,
      image: images.bride,
      variant: 'bride',
    },
    {
      role: 'Mempelai Pria',
      name: couple.groomFull,
      parents: couple.groomParents,
      ig: couple.groomInstagram,
      image: images.groom,
      variant: 'groom',
    },
  ];

  return (
    <section
      id="mempelai"
      aria-label="Profil Mempelai"
      className="relative overflow-clip bg-gradient-to-b from-[#7b9a9e] via-[#a79385] to-[#8d7161] px-4 py-14 sm:px-5"
    >
      <BatikSideBorder side="left" light={true} className="opacity-60" />
      <BatikSideBorder side="right" light={true} className="opacity-60" />

      {/* Ornate Parchment Heritage Card with Batik Watermark + 4 Javanese Corner Ornaments */}
      <div className="paper-texture relative z-10 mx-auto overflow-clip rounded-[30px] border-2 border-[#c9ad8a]/80 bg-[#f4ede4] px-6 py-12 text-center text-[#492e27] shadow-[0_22px_55px_rgba(36,22,16,0.3)]">
        <BatikPatternBackdrop light={false} />
        <SectionCornerFrames light={false} />

        <RevealSection variant="up" className="relative z-10">
          <GununganCrest light={false} className="mb-3" />
          <p className="font-serif text-lg sm:text-xl font-semibold text-[#5a3e31]">
            {greeting.salam}
          </p>
          <p className="mt-3 font-serif text-sm sm:text-[0.98rem] leading-relaxed text-[#5c4437]/95">
            {greeting.intro}
          </p>
          <FiligreeDivider light={false} className="mt-4" />
        </RevealSection>

        <div className="relative z-10 mt-8 flex flex-col items-center gap-8">
          {profiles.map((person, index) => (
            <React.Fragment key={person.role}>
              <div className="flex w-full flex-col items-center">
                {/* Arched Carved Gebyok Portrait Frame */}
                <RevealSection variant="zoom">
                  <div className="relative h-76 w-56 sm:h-82 sm:w-60 rounded-t-[150px] rounded-b-[110px] border-2 border-[#b9956b] bg-[#36241c] p-2 shadow-[0_16px_38px_rgba(45,28,20,0.36)]">
                    <div className="h-full w-full overflow-hidden rounded-t-[140px] rounded-b-[100px] border border-[#e3c38f]/45">
                      <PortraitWithFallback
                        src={person.image}
                        variant={person.variant}
                        gebyokBackdrop={images.gebyokArch}
                        alt={`${person.role} ${person.name}`}
                      />
                    </div>
                  </div>
                </RevealSection>

                <RevealSection variant="up" delay={100} className="flex flex-col items-center">
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.26em] uppercase text-[#86644d]">
                    <span className="h-px w-5 bg-[#b59373]" />
                    {person.role}
                    <span className="h-px w-5 bg-[#b59373]" />
                  </span>

                  <h3 className="mt-1.5 font-serif text-2xl sm:text-[1.8rem] font-semibold leading-snug text-[#462d24]">
                    {person.name}
                  </h3>

                  <p className="mt-2 max-w-[280px] text-xs sm:text-sm leading-relaxed text-[#674c3e]">
                    {person.parents}
                  </p>

                  {person.ig && (
                    <a
                      href={`https://instagram.com/${person.ig.replace('@', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#a18065]/65 bg-[#faf4ec] px-4 py-1 text-xs font-medium text-[#5a3f32] shadow-xs transition hover:bg-[#52392d] hover:text-[#f7efe6]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{person.ig}</span>
                    </a>
                  )}
                </RevealSection>
              </div>

              {index === 0 && (
                <RevealSection
                  variant="zoom"
                  aria-hidden="true"
                  className="flex items-center justify-center gap-4 py-1"
                >
                  <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#a58367]" />
                  <KawungMotif variant="dark" className="h-6 w-6 opacity-75" />
                  <span
                    className="text-4xl text-[#78533f]"
                    style={{ fontFamily: 'var(--font-script)' }}
                  >
                    &amp;
                  </span>
                  <KawungMotif variant="dark" className="h-6 w-6 opacity-75" />
                  <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#a58367]" />
                </RevealSection>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * SECTION 4 & 5: Live Countdown + Event Details (Akad & Resepsi)
 */
export function EventsSection({ weddingData }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: false });

  useEffect(() => {
    const target = new Date(weddingData.date.isoStart).getTime();

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        passed: false,
      });
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [weddingData.date.isoStart]);

  const calendarUrl = buildGoogleCalendarUrl(weddingData);

  return (
    <section
      id="acara"
      aria-label="Hitung Mundur dan Rangkaian Acara"
      className="relative overflow-clip bg-gradient-to-b from-[#4d372c] via-[#5c4336] to-[#473126] px-5 pt-16 pb-32 text-center text-[#f5ede4]"
    >
      <BatikPatternBackdrop light={true} />
      <BatikSideBorder side="left" light={true} />
      <BatikSideBorder side="right" light={true} />
      <SectionCornerFrames light={true} />
      <AmberButterflies className="opacity-65" />

      <RevealSection variant="up" className="relative z-10">
        <GununganCrest light={true} />
        <p className="mt-2 text-xs tracking-[0.28em] uppercase text-[#e6cfa8]/90">
          Save The Date
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-[#fbf4ec]">
          Menuju Hari Bahagia
        </h2>
        <p className="mt-2 font-serif text-base tracking-wide text-[#eadbd0]/90">
          {weddingData.date.displayFull}
        </p>

        {/* Live Countdown Boxes */}
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2.5">
          {[
            { label: 'Hari', value: timeLeft.days },
            { label: 'Jam', value: timeLeft.hours },
            { label: 'Menit', value: timeLeft.minutes },
            { label: 'Detik', value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#e3c699]/45 bg-[#3b281f]/80 px-2 py-3.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)]"
            >
              <span className="block font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#fdf5e6]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="mt-0.5 block text-[11px] tracking-wider uppercase text-[#e3ceb3]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#e8cfa5]/85 bg-gradient-to-r from-[#f7efe3] via-[#fffaf2] to-[#f4e7d4] px-6 py-2.5 text-sm font-medium text-[#4a3126] shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <CalendarPlus className="h-4 w-4 text-[#78533d]" />
          <span>Simpan ke Google Calendar</span>
        </a>
      </RevealSection>

      {/* Event Cards (Akad Nikah & Resepsi) */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-sm flex-col gap-7">
        {weddingData.events.map((ev, idx) => (
          <RevealSection
            key={ev.id}
            variant="zoom"
            delay={idx * 90}
            className="paper-texture relative overflow-hidden rounded-t-[130px] rounded-b-[26px] border-2 border-[#d4b68c]/85 bg-[#f2eae0] px-6 pt-12 pb-9 text-[#4a3428] shadow-[0_22px_48px_rgba(24,14,10,0.42)]"
          >
            <BatikPatternBackdrop light={false} className="opacity-[0.07]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-t-[122px] rounded-b-[18px] border border-[#b5936d]/55"
            />
            <div className="relative flex justify-center mb-1">
              <KawungMotif variant="dark" className="h-8 w-8 opacity-80" />
            </div>
            <span className="relative text-[11px] font-medium tracking-[0.26em] uppercase text-[#826858]">
              Rangkaian Acara
            </span>
            <h3 className="relative mt-1 font-serif text-3xl font-semibold text-[#543e31]">
              {ev.title}
            </h3>

            <FiligreeDivider light={false} className="my-2 opacity-80" />

            <div className="relative mt-2 space-y-2.5 text-sm text-[#584336]">
              <div className="flex items-center justify-center gap-2 font-medium">
                <Calendar className="h-4 w-4 shrink-0 text-[#7d6252]" />
                <span>
                  {ev.day}, {ev.date}
                </span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#7d6252]" />
                <span>{ev.time}</span>
              </div>
              <div className="pt-2">
                <p className="font-serif text-lg font-semibold text-[#473428]">
                  {ev.venue}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6b5345]">
                  {ev.address}
                </p>
              </div>
            </div>

            <a
              href={ev.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="relative mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#5f483a] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#f7efe6] shadow transition hover:bg-[#4a372b]"
            >
              <MapPin className="h-4 w-4" />
              <span>Buka Google Maps</span>
            </a>
          </RevealSection>
        ))}
      </div>

      <PastelFloralGarden className="absolute inset-x-0 -bottom-2 z-20" />
    </section>
  );
}

/**
 * SECTION 6: Love Story Timeline
 */
export function LoveStorySection({ loveStory }) {
  return (
    <section
      id="cerita"
      aria-label="Kisah Cinta Mempelai"
      className="paper-texture relative overflow-clip bg-[#f1e9df] px-6 py-16 text-[#4a3428]"
    >
      <BatikPatternBackdrop light={false} />
      <SectionCornerFrames light={false} />

      <RevealSection variant="up" className="relative z-10 text-center">
        <GununganCrest light={false} className="mb-2" />
        <p className="text-xs tracking-[0.28em] uppercase text-[#826450]">
          Our Journey
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#4e3528]">
          Kisah Cinta Kami
        </h2>
        <FiligreeDivider light={false} className="mt-2" />
      </RevealSection>

      <ol className="relative z-10 mx-auto mt-8 max-w-sm space-y-6 border-s-2 border-[#b89572]/80 ps-6">
        {loveStory.map((item, idx) => (
          <RevealSection
            as="li"
            key={item.year}
            variant={idx % 2 === 0 ? 'right' : 'left'}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -start-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#5f483a] bg-[#f7f1ea]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#5f483a]" />
            </span>
            <div className="rounded-2xl border border-[#c8b4a3]/75 bg-[#f7f1ea]/90 p-4 shadow-sm">
              <span className="inline-block rounded-full bg-[#5f483a] px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-[#f7efe6]">
                {item.year}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#4b382c]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#654e40]">
                {item.description}
              </p>
            </div>
          </RevealSection>
        ))}
      </ol>
    </section>
  );
}

/**
 * SECTION 7: Photo Gallery with Native Accessible Lightbox (<dialog closedby="any">)
 */
export function GallerySection({ gallery, gebyokArch }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const titleId = useId();

  // Buka & tutup native modal dialog via showModal() + light-dismiss fallback untuk Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setActiveIndex(null);
    };
    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss ketika browser belum mendukung closedBy (Modern Web Guidance)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  const currentItem = activeIndex !== null ? gallery[activeIndex] : null;
  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  const goNext = () =>
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="galeri"
      aria-label="Galeri Foto Mempelai"
      className="relative overflow-clip bg-gradient-to-b from-[#e4d8ca] via-[#dfd2c3] to-[#d6c6b5] px-5 py-16 text-[#4a3428]"
    >
      <BatikPatternBackdrop light={false} />
      <SectionCornerFrames light={false} />

      <RevealSection variant="up" className="relative z-10 text-center">
        <GununganCrest light={false} className="mb-2" />
        <p className="text-xs tracking-[0.28em] uppercase text-[#7a5d4a]">
          Moments Captured
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#4d3528]">
          Galeri Momen
        </h2>
        <p className="mt-1 text-xs text-[#6e5444]">
          Ketuk foto untuk melihat tampilan penuh
        </p>
        <FiligreeDivider light={false} className="mt-2" />
      </RevealSection>

      <div className="relative z-10 mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3">
        {gallery.map((item, idx) => (
          <RevealSection
            key={idx}
            variant={idx === 0 ? 'zoom' : idx % 2 === 1 ? 'left' : 'right'}
            className={idx === 0 ? 'col-span-2' : 'col-span-1'}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#b59f8d]/70 bg-[#5d4638] text-left shadow-md transition hover:shadow-xl"
              aria-label={`Lihat foto: ${item.caption}`}
            >
              <div className={idx === 0 ? 'aspect-[16/10] w-full' : 'aspect-[3/4] w-full'}>
                <PortraitWithFallback
                  src={item.src}
                  variant={item.variant || 'couple'}
                  gebyokBackdrop={gebyokArch}
                  alt={item.alt}
                  imgClassName="transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2f221a]/80 via-[#2f221a]/30 to-transparent px-3 py-2.5">
                <p className="truncate font-serif text-xs text-[#f7efe6]">
                  {item.caption}
                </p>
              </div>
            </button>
          </RevealSection>
        ))}
      </div>

      {/* Native <dialog> Lightbox Modal with closedby="any" */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={titleId}
        className="w-[92vw] max-w-md rounded-2xl bg-[#3d2d24] text-[#f7efe6] shadow-2xl"
      >
        {currentItem && (
          <div className="relative overflow-hidden rounded-2xl border border-[#b79d89]/45 bg-[#3d2d24]">
            <div className="flex items-center justify-between border-b border-[#b79d89]/25 px-4 py-3">
              <h1 id={titleId} className="truncate font-serif text-base text-[#f7efe6]">
                {currentItem.caption}
              </h1>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Tutup tampilan foto"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#eadbd0] transition hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[3/4] max-h-[68dvh] w-full bg-[#2a1e17]">
              <PortraitWithFallback
                src={currentItem.src}
                variant={currentItem.variant || 'couple'}
                gebyokBackdrop={gebyokArch}
                alt={currentItem.alt}
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg border border-[#c8b29e]/40 px-3 text-xs text-[#f2e6da] hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Sebelumnya</span>
              </button>
              <span className="text-xs text-[#d6c2ae]">
                {activeIndex + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg border border-[#c8b29e]/40 px-3 text-xs text-[#f2e6da] hover:bg-white/10"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

/**
 * SECTION 8: Amplop Digital / Wedding Gift
 */
export function WeddingGiftSection({ gifts }) {
  const [copiedId, setCopiedId] = useState('');
  const [showAccounts, setShowAccounts] = useState(true);

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\s+/g, ''));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 2400);
    } catch {
      // Fallback copy
      const el = document.createElement('textarea');
      el.value = text.replace(/\s+/g, '');
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 2400);
    }
  };

  return (
    <section
      id="hadiah"
      aria-label="Amplop Digital dan Tanda Kasih"
      className="relative overflow-clip bg-gradient-to-b from-[#4e372c] via-[#5c4336] to-[#483227] px-5 py-16 text-center text-[#f6eee6]"
    >
      <BatikPatternBackdrop light={true} />
      <BatikSideBorder side="left" light={true} />
      <BatikSideBorder side="right" light={true} />
      <SectionCornerFrames light={true} />

      <div className="relative z-10 mx-auto max-w-sm">
        <RevealSection variant="up">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#dfd0c1]/40 bg-[#4b382c]">
            <Gift className="h-5 w-5 text-[#ecdcc9]" />
          </div>

          <p className="mt-3 text-xs tracking-[0.28em] uppercase text-[#e4d3c2]/80">
            Wedding Gift
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-[#fbf4ec]">
            Amplop Digital
          </h2>
          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#eadbd0]/90">
            {gifts.intro}
          </p>

          <button
            type="button"
            aria-expanded={showAccounts}
            onClick={() => setShowAccounts((v) => !v)}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#e6d5c4]/65 px-5 py-2 text-xs font-medium tracking-wider uppercase text-[#f6eee6] transition hover:bg-white/10"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{showAccounts ? 'Sembunyikan Rekening' : 'Tampilkan Rekening'}</span>
          </button>
        </RevealSection>

        {/* Live region announcement for copy feedback */}
        <div role="status" aria-live="polite" className="sr-only">
          {copiedId ? 'Berhasil menyalin ke papan klip.' : ''}
        </div>

        {showAccounts && (
          <RevealSection variant="zoom" className="mt-6 space-y-4 text-left">
            {gifts.accounts.map((acc) => {
              const isCopied = copiedId === acc.bank;
              return (
                <div
                  key={acc.bank}
                  className="rounded-2xl border border-[#d6c2ae]/35 bg-gradient-to-br from-[#4d392d] to-[#3f2e24] p-5 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold text-[#f7efe6]">
                      {acc.bank}
                    </span>
                    <span className="rounded bg-[#b59776]/25 px-2 py-0.5 text-[10px] tracking-widest uppercase text-[#e7d6c3]">
                      Transfer
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-lg tracking-wider text-[#fff8f0]">
                    {acc.number}
                  </p>
                  <p className="mt-1 text-xs text-[#dfd0c1]/85">
                    a.n. {acc.holder}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(acc.number, acc.bank)}
                    className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ece3d8] px-4 py-2 text-xs font-semibold text-[#4c372b] transition hover:bg-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" />
                        <span>Nomor Rekening Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Salin Nomor Rekening</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}

            {gifts.shippingAddress && (
              <div className="rounded-2xl border border-[#d6c2ae]/30 bg-[#4b382c]/80 p-5">
                <p className="font-serif text-base font-semibold text-[#f7efe6]">
                  Kirim Kado Fisik
                </p>
                <p className="mt-1 text-xs text-[#e8d9c8]">
                  Penerima: {gifts.shippingAddress.recipient}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#d9c7b6]">
                  {gifts.shippingAddress.address}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(gifts.shippingAddress.address, 'alamat')}
                  className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#dfd0c1]/45 px-3.5 py-1.5 text-xs text-[#f6eee6] transition hover:bg-white/10"
                >
                  {copiedId === 'alamat' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>Alamat Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </RevealSection>
        )}
      </div>
    </section>
  );
}

/**
 * SECTION 9: RSVP & Ucapan Doa (100% Frontend Tanpa Backend — localStorage + WhatsApp)
 * Mengikuti Modern Web Guidance: semantic <form>, <fieldset>/<legend> radio buttons,
 * visible <label>, min 48px touch targets, accessible aria-live feedback.
 */
const STORAGE_KEY = 'undangan_viona_vicky_wishes_v1';

export function RsvpAndWishesSection({ weddingData, defaultGuestName }) {
  const formHeadingId = useId();
  const [wishes, setWishes] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Abaikan jika localStorage diblokir
    }
    return weddingData.initialWishes;
  });

  const [name, setName] = useState(
    defaultGuestName && defaultGuestName !== 'Nama Tamu' ? defaultGuestName : ''
  );
  const [attendance, setAttendance] = useState('hadir');
  const [guests, setGuests] = useState('1');
  const [message, setMessage] = useState('');
  const [statusNotice, setStatusNotice] = useState('');

  const counts = wishes.reduce(
    (acc, w) => {
      if (w.attendance === 'hadir') acc.hadir += 1;
      else if (w.attendance === 'tidak') acc.tidak += 1;
      else acc.ragu += 1;
      return acc;
    },
    { hadir: 0, tidak: 0, ragu: 0 }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) return;

    const newWish = {
      id: `w-${Date.now()}`,
      name: trimmedName,
      attendance,
      guests: Number(guests) || 1,
      message: trimmedMsg,
      createdAt: 'Baru saja',
    };

    const next = [newWish, ...wishes];
    setWishes(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan jika penyimpanan lokal penuh
    }

    setMessage('');
    setStatusNotice('Terima kasih! Ucapan & konfirmasi kehadiran Anda telah tercatat.');
  };

  const handleSendWhatsApp = () => {
    const labelMap = {
      hadir: `Hadir (${guests} orang)`,
      tidak: 'Berhalangan Hadir',
      ragu: 'Masih Ragu',
    };
    const guestLabel = name.trim() || defaultGuestName || 'Tamu Undangan';
    const text = [
      `Halo ${weddingData.couple.firstShort} & ${weddingData.couple.secondShort},`,
      `Saya *${guestLabel}* ingin mengonfirmasi kehadiran di acara pernikahan:`,
      `- Kehadiran: ${labelMap[attendance]}`,
      message.trim() ? `- Ucapan & Doa: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${weddingData.rsvpWhatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const badgeStyle = {
    hadir: 'bg-emerald-900/12 text-emerald-900 border-emerald-900/20',
    tidak: 'bg-rose-900/12 text-rose-900 border-rose-900/20',
    ragu: 'bg-amber-900/12 text-amber-900 border-amber-900/20',
  };

  const badgeText = {
    hadir: 'Hadir',
    tidak: 'Tidak Hadir',
    ragu: 'Masih Ragu',
  };

  return (
    <section
      id="rsvp"
      aria-label="Konfirmasi Kehadiran dan Buku Tamu"
      className="paper-texture relative overflow-clip bg-[#f1e9df] px-5 py-16 text-[#4a3428]"
    >
      <BatikPatternBackdrop light={false} />
      <SectionCornerFrames light={false} />

      <div className="relative z-10 mx-auto max-w-sm">
        <RevealSection variant="up" className="text-center">
          <GununganCrest light={false} className="mb-2" />
          <p className="text-xs tracking-[0.28em] uppercase text-[#7f604d]">
            Wishes &amp; RSVP
          </p>
          <h2 id={formHeadingId} className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#523d30]">
            Ucapan &amp; Kehadiran
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6b5344]">
            Berikan doa restu serta konfirmasi kehadiran Bapak/Ibu/Saudara/i.
          </p>
          <FiligreeDivider light={false} className="mt-2" />
        </RevealSection>

        {/* Summary Counters */}
        <RevealSection variant="up" className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-[#c8b5a4] bg-[#f7f1ea] py-2.5">
            <span className="block font-serif text-xl font-bold text-[#4a372b]">
              {counts.hadir}
            </span>
            <span className="text-[11px] text-[#755b4b]">Hadir</span>
          </div>
          <div className="rounded-xl border border-[#c8b5a4] bg-[#f7f1ea] py-2.5">
            <span className="block font-serif text-xl font-bold text-[#4a372b]">
              {counts.ragu}
            </span>
            <span className="text-[11px] text-[#755b4b]">Masih Ragu</span>
          </div>
          <div className="rounded-xl border border-[#c8b5a4] bg-[#f7f1ea] py-2.5">
            <span className="block font-serif text-xl font-bold text-[#4a372b]">
              {counts.tidak}
            </span>
            <span className="text-[11px] text-[#755b4b]">Tidak Hadir</span>
          </div>
        </RevealSection>

        {/* Semantic Accessible Form */}
        <RevealSection variant="zoom">
        <form
          onSubmit={handleSubmit}
          aria-labelledby={formHeadingId}
          className="mt-6 space-y-4 rounded-2xl border border-[#c5b19f] bg-[#f7f2ec] p-5 shadow-sm"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="rsvp-name" className="text-xs font-semibold text-[#543f32]">
              Nama Lengkap <span aria-hidden="true" className="text-rose-800">*</span>
            </label>
            <input
              id="rsvp-name"
              name="guest_name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              enterKeyHint="next"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (statusNotice) setStatusNotice('');
              }}
              placeholder="Contoh: Raka Pratama"
              className="min-h-[48px] w-full rounded-xl border border-[#b7a08d] bg-white px-3.5 py-2.5 text-[#3e2d23] placeholder:text-[#9c8676]"
            />
          </div>

          {/* 3 mutually exclusive choices -> visible radio buttons inside <fieldset> + <legend> */}
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-[#543f32]">
              Konfirmasi Kehadiran <span aria-hidden="true" className="text-rose-800">*</span>
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'hadir', label: 'Hadir' },
                { value: 'ragu', label: 'Ragu' },
                { value: 'tidak', label: 'Berhalangan' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  htmlFor={`att-${opt.value}`}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-medium transition ${
                    attendance === opt.value
                      ? 'border-[#5f483a] bg-[#5f483a] text-[#f7efe6]'
                      : 'border-[#c6b2a1] bg-white text-[#574235] hover:bg-[#f2e9df]'
                  }`}
                >
                  <input
                    id={`att-${opt.value}`}
                    type="radio"
                    name="attendance"
                    value={opt.value}
                    checked={attendance === opt.value}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="sr-only"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {attendance === 'hadir' && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="rsvp-guests" className="text-xs font-semibold text-[#543f32]">
                Jumlah Tamu
              </label>
              <div className="relative">
                <Users className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#806656]" />
                <select
                  id="rsvp-guests"
                  name="guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#b7a08d] bg-white py-2.5 ps-10 pe-4 text-[#3e2d23]"
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                  <option value="3">3 Orang</option>
                  <option value="4">4 Orang / Keluarga</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="rsvp-message" className="text-xs font-semibold text-[#543f32]">
              Ucapan &amp; Doa <span aria-hidden="true" className="text-rose-800">*</span>
            </label>
            <textarea
              id="rsvp-message"
              name="message"
              rows={3}
              required
              minLength={3}
              maxLength={400}
              enterKeyHint="done"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (statusNotice) setStatusNotice('');
              }}
              placeholder="Tuliskan ucapan & doa terbaik untuk kedua mempelai..."
              className="min-h-[96px] w-full resize-y rounded-xl border border-[#b7a08d] bg-white px-3.5 py-2.5 text-[#3e2d23] placeholder:text-[#9c8676]"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5f483a] px-4 py-2.5 text-sm font-medium text-[#f7efe6] shadow transition hover:bg-[#49362b]"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Ucapan</span>
            </button>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#5f483a]/60 bg-transparent px-4 py-2.5 text-xs sm:text-sm font-medium text-[#523d30] transition hover:bg-[#5f483a]/10"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Konfirmasi Langsung via WhatsApp</span>
            </button>
          </div>

          <div role="status" aria-live="polite" className="min-h-[1.25rem] text-center text-xs font-medium text-emerald-800">
            {statusNotice}
          </div>
        </form>
        </RevealSection>

        {/* Guestbook List */}
        <RevealSection variant="up" className="mt-6 space-y-3">
          <p className="text-xs font-medium tracking-wider uppercase text-[#755b4b]">
            {wishes.length} Ucapan &amp; Doa
          </p>
          {wishes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#c5b19f] bg-[#f8f3ed]/80 px-4 py-7 text-center">
              <p className="font-serif text-base text-[#5a4336]">
                Belum ada ucapan &amp; doa
              </p>
              <p className="mt-1 text-xs text-[#7d6454]">
                Jadilah yang pertama mengirimkan doa restu untuk{' '}
                {weddingData.couple.firstShort} &amp; {weddingData.couple.secondShort}.
              </p>
            </div>
          ) : (
            <div className="max-h-80 space-y-3 overflow-y-auto pe-1">
              {wishes.map((w) => (
                <article
                  key={w.id}
                  className="rounded-2xl border border-[#cdbba9] bg-[#f8f3ed] p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-base font-semibold text-[#48352a]">
                      {w.name}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                        badgeStyle[w.attendance] || badgeStyle.hadir
                      }`}
                    >
                      {badgeText[w.attendance] || 'Hadir'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5c4639]">
                    {w.message}
                  </p>
                  <p className="mt-2 text-[10px] text-[#8d7564]">{w.createdAt}</p>
                </article>
              ))}
            </div>
          )}
        </RevealSection>
      </div>
    </section>
  );
}

/**
 * SECTION 10: Closing Section
 */
export function ClosingSection({ couple, onReplayIntro }) {
  return (
    <footer className="relative overflow-clip bg-gradient-to-b from-[#4f392d] via-[#463126] to-[#36231b] px-6 pt-16 pb-36 text-center text-[#f5ede4]">
      <BatikPatternBackdrop light={true} />
      <SectionCornerFrames light={true} />
      <AmberButterflies className="opacity-70" />

      <RevealSection variant="up" className="relative z-10 mx-auto max-w-sm">
        <GununganCrest light={true} className="mb-4" />
        <p className="text-xs sm:text-sm leading-relaxed text-[#eadbd0]/90">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
          kedua mempelai.
        </p>

        <p className="mt-5 font-serif text-base font-medium text-[#f7efe6]">
          Wassalamualaikum Warahmatullaahi Wabarakaatuh
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-[#e4d3c2]">
          <Heart className="h-4 w-4 fill-current opacity-80" />
        </div>

        <p className="mt-3 text-xs tracking-[0.24em] uppercase text-[#e4d3c2]/80">
          Kami yang berbahagia
        </p>
        <p
          className="mt-2 text-5xl text-[#fff8f0]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {couple.firstShort} &amp; {couple.secondShort}
        </p>
        <p className="mt-2 font-serif text-sm tracking-widest text-[#e6d5c4]">
          {couple.hashtag}
        </p>

        <button
          type="button"
          onClick={onReplayIntro}
          className="mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#e6d5c4]/45 bg-[#3e2620]/75 px-4 py-2 text-xs text-[#f2e6da] transition hover:bg-[#3e2620]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Putar Ulang Animasi Pembuka</span>
        </button>
      </RevealSection>

      <PastelFloralGarden className="absolute inset-x-0 bottom-0 z-20" />
    </footer>
  );
}
