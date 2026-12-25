import { useLayoutEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Pinned hanya di layar cukup besar dan jika pengguna tidak meminta "reduce motion"
const QUERY = '(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export const usePinned = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches);

export const PinnedHorizontal = ({ id, header, children }: { id: string; header: ReactNode; children: ReactNode }) => {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const el = track.current!;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [children]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  // Navigasi keyboard: gulir halaman sampai kartu yang difokus terlihat
  const onFocus = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    const card = target.closest('li');
    const first = track.current?.firstElementChild as HTMLElement | null;
    if (!card || !first || !section.current || !target.matches(':focus-visible')) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(distance, card.offsetLeft - first.offsetLeft) });
  };

  return (
    <section ref={section} id={id} aria-labelledby={`${id}-title`} className="relative border-t border-line" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-6 overflow-clip pt-16">
        <div className="wrap">{header}</div>
        <motion.ul ref={track} style={{ x }} onFocus={onFocus} className="relative flex w-full gap-6 px-[max(2rem,calc((100vw-72rem)/2+2rem))]">
          {children}
        </motion.ul>
        <div aria-hidden="true" className="wrap">
          <div className="h-px bg-line"><motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-accent" /></div>
        </div>
      </div>
    </section>
  );
};