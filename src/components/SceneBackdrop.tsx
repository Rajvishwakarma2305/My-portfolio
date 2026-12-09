import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ShaderPlayground } from './ShaderPlayground';

export function SceneBackdrop() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030303]"
    >
      {/* Subtle Three.js GLSL ambient light field */}
      <ShaderPlayground />

      {/* Dramatic fixed studio portrait anchored on the right side like Sarthak's scene-backdrop */}
      {!imgError && (
        <div
          className="absolute top-0 right-0 h-full w-full md:w-[58vw] lg:w-[48vw]"
          style={{
            maskImage:
              'radial-gradient(ellipse 75% 80% at 62% 45%, rgba(0,0,0,0.88) 15%, rgba(0,0,0,0.35) 55%, transparent 82%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 80% at 62% 45%, rgba(0,0,0,0.88) 15%, rgba(0,0,0,0.35) 55%, transparent 82%)',
          }}
        >
          <img
            src={PROFILE.heroPortrait}
            alt=""
            loading="eager"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top opacity-75 contrast-110 saturate-90"
          />
        </div>
      )}

      {/* Left-to-right readability vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #030303 0%, rgba(3,3,3,0.85) 38%, rgba(3,3,3,0.25) 75%, rgba(3,3,3,0.55) 100%)',
        }}
      />
    </div>
  );
}
