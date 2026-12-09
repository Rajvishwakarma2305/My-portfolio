import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    if (completedRef.current) return;
    completedRef.current = true;

    const el = overlayRef.current;
    if (!el) {
      onComplete();
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    gsap.to(el, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.7,
      ease: 'power4.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const state = { value: 0 };
    const anim = animate(state, {
      value: 100,
      duration: 760,
      ease: 'outQuart',
      onUpdate: () => {
        const val = Math.round(state.value);
        setProgress(val);
        if (lineRef.current) {
          lineRef.current.style.transform = `scaleX(${val / 100})`;
        }
      },
      onComplete: () => {
        window.setTimeout(dismiss, 130);
      },
    });

    const fallback = window.setTimeout(dismiss, 1350);

    return () => {
      anim.pause();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading portfolio"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030303] px-6 py-8 text-[#f1eee8] md:px-14 md:py-10"
    >
      <div className="flex items-center justify-between border-b border-[#ccdcf5]/15 pb-4 font-mono text-[10px] tracking-[1.2px] text-[#aaa9a4]">
        <span>MUMBAI, INDIA · B.SC. IT PORTFOLIO</span>
        <button
          type="button"
          onClick={dismiss}
          className="cursor-pointer text-[#f1eee8] underline underline-offset-4 transition-colors hover:text-[#ff8c59]"
        >
          SKIP INTRO
        </button>
      </div>

      <div className="mx-auto w-full max-w-4xl">
        <span className="font-mono text-[10px] tracking-[1.2px] text-[#ff8c59]">
          A HUMAN PERSPECTIVE ON BUILDING
        </span>
        <h2 className="mt-3 text-4xl font-normal tracking-[-0.04em] text-[#f1eee8] md:text-6xl">
          Curious sketch to <em className="accent-serif">working code.</em>
        </h2>
      </div>

      <div>
        <div className="mb-4 h-px w-full overflow-hidden bg-[#ccdcf5]/15">
          <div
            ref={lineRef}
            className="h-full w-full origin-left bg-[#ff8c59]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[10px] tracking-[1.2px] text-[#aaa9a4]">
            PREPARING CASE STUDIES &amp; VISUAL STAGE
          </span>
          <span className="font-mono text-4xl font-normal tracking-tighter tabular-nums text-[#f1eee8] md:text-6xl">
            {String(progress).padStart(3, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
