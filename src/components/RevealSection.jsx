import React, { useEffect, useRef, useState } from 'react';

const HIDDEN_CLASSES = {
  up: 'reveal-hidden-up',
  zoom: 'reveal-hidden-zoom',
  left: 'reveal-hidden-left',
  right: 'reveal-hidden-right',
};

/**
 * RevealSection
 * Animasi slide/zoom/fade yang halus & konsisten di seluruh browser (Chrome, Safari, HP)
 * saat pengguna scroll/swipe naik maupun turun.
 */
export function RevealSection({
  children,
  className = '',
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  id,
  style,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            // Reset saat elemen benar-benar keluar dari layar agar animasi main lagi saat slide naik-turun
            setVisible(false);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -45px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = HIDDEN_CLASSES[variant] || HIDDEN_CLASSES.up;

  return (
    <Tag
      id={id}
      ref={ref}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      className={`reveal-item ${visible ? 'reveal-visible' : hiddenClass} ${className}`}
    >
      {children}
    </Tag>
  );
}
