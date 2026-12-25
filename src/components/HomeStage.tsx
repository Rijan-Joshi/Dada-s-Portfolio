import { PointerEvent, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { PageRoute } from '../utils/portfolio';

interface HomeStageProps {
  onNavigate: (route: PageRoute) => void;
  onStartMusic: (trackId?: string) => void;
}

const CUTOUT_PORTRAIT = '/src/assets/images/nishan_cutout_alpha.png';

const YE_NOTES = [
  'Graduation era',
  'MBDTF on loop',
  'Yeezus minimalism',
  'Runaway piano',
];

const MESSI_NOTES = [
  'Always #10',
  'Lusail 2022',
  '91 goals in 2012',
  'Zero wasted steps',
];

export function HomeStage({ onNavigate, onStartMusic }: HomeStageProps) {
  const [introKey, setIntroKey] = useState(0);
  const [hoveredSide, setHoveredSide] = useState<'none' | 'kanye' | 'messi'>('none');
  const [yePopKey, setYePopKey] = useState(0);
  const [messiPopKey, setMessiPopKey] = useState(0);
  const [yeNoteIdx, setYeNoteIdx] = useState(-1);
  const [messiNoteIdx, setMessiNoteIdx] = useState(-1);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--px', '0');
    stage.style.setProperty('--py', '0');
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const kickParallax = () => {
    if (rafRef.current !== null) return;
    const step = () => {
      const stage = stageRef.current;
      if (!stage) {
        rafRef.current = null;
        return;
      }
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.08;
      currentRef.current.y += dy * 0.08;
      stage.style.setProperty('--px', currentRef.current.x.toFixed(4));
      stage.style.setProperty('--py', currentRef.current.y.toFixed(4));

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    };
    kickParallax();
  };

  const handlePointerLeave = () => {
    setHoveredSide('none');
    targetRef.current = { x: 0, y: 0 };
    kickParallax();
  };

  const handleReplay = () => {
    setHoveredSide('none');
    setYeNoteIdx(-1);
    setMessiNoteIdx(-1);
    setIntroKey((k) => k + 1);
  };

  const handleTapYeSticker = () => {
    setYePopKey((k) => k + 1);
    setYeNoteIdx((i) => (i + 1) % YE_NOTES.length);
  };

  const handleTapMessiSticker = () => {
    setMessiPopKey((k) => k + 1);
    setMessiNoteIdx((i) => (i + 1) % MESSI_NOTES.length);
  };

  return (
    <section
      key={introKey}
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Nishan Shrestha portfolio opening"
      className={`relative w-full h-[100svh] min-h-[620px] max-h-[1120px] text-[#111110] overflow-hidden select-none transition-colors duration-700 ease-out ${
        hoveredSide === 'kanye'
          ? 'bg-[#ECE4D6]'
          : hoveredSide === 'messi'
          ? 'bg-[#E3EEF8]'
          : 'bg-[#F7F6F2]'
      }`}
    >
      {/* Delicate architectural drafting hairlines matching active hover mood */}
      <div
        aria-hidden="true"
        className={`anim-rule-y pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px z-0 transition-colors duration-700 ${
          hoveredSide === 'kanye'
            ? 'bg-[#5A4428]/[0.12]'
            : hoveredSide === 'messi'
            ? 'bg-[#174A7A]/[0.10]'
            : 'bg-[#111110]/[0.05]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`anim-rule-x pointer-events-none absolute left-6 right-6 sm:left-12 sm:right-12 bottom-[58px] h-px z-10 transition-colors duration-700 ${
          hoveredSide === 'kanye'
            ? 'bg-[#CBBAA0]'
            : hoveredSide === 'messi'
            ? 'bg-[#BDD2E6]'
            : 'bg-[#DCDAD2]'
        }`}
      />

      {/* Subtle full-bleed ambient iconic background reveal on sticker hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out overflow-hidden ${
          hoveredSide === 'kanye' ? 'opacity-[0.40]' : 'opacity-0'
        }`}
      >
        <img
          src={PROFILE.kanyeImage}
          alt=""
          className={`w-full h-full object-cover object-[center_38%] contrast-[1.08] sepia-[22%] transition-transform duration-1000 ease-out ${
            hoveredSide === 'kanye' ? 'scale-[1.24] -translate-x-[11%]' : 'scale-[1.20] -translate-x-[11%]'
          }`}
        />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out overflow-hidden ${
          hoveredSide === 'messi' ? 'opacity-[0.34]' : 'opacity-0'
        }`}
      >
        <img
          src={PROFILE.messiImage}
          alt=""
          className={`w-full h-full object-cover object-[center_4%] saturate-[1.15] contrast-[1.04] transition-transform duration-1000 ease-out ${
            hoveredSide === 'messi' ? 'scale-[1.05]' : 'scale-100'
          }`}
        />
      </div>

      {/* Delicate edge veil keeping top meta & bottom navigation crisp during hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 z-0 transition-opacity duration-700 ${
          hoveredSide === 'kanye'
            ? 'opacity-100 bg-gradient-to-b from-[#ECE4D6]/85 to-transparent'
            : hoveredSide === 'messi'
            ? 'opacity-100 bg-gradient-to-b from-[#E3EEF8]/85 to-transparent'
            : 'opacity-0'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 z-0 transition-opacity duration-700 ${
          hoveredSide === 'kanye'
            ? 'opacity-100 bg-gradient-to-t from-[#ECE4D6]/90 to-transparent'
            : hoveredSide === 'messi'
            ? 'opacity-100 bg-gradient-to-t from-[#E3EEF8]/90 to-transparent'
            : 'opacity-0'
        }`}
      />

      {/* Quiet top margin: role left, YouTube @nisanx10 with real profile picture right (NOT a header bar) */}
      <div className="anim-quiet-meta absolute top-5 sm:top-7 left-5 right-5 sm:left-12 sm:right-12 flex items-center justify-between gap-4 z-30">
        <span
          className={`pointer-events-none text-[11px] font-mono transition-colors duration-700 ${
            hoveredSide === 'kanye'
              ? 'text-[#6A5338]'
              : hoveredSide === 'messi'
              ? 'text-[#315578]'
              : 'text-[#66645E]'
          }`}
        >
          Civil Engineer · Kathmandu
        </span>

        <a
          href={PROFILE.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open nisanx10 on YouTube"
          className="group inline-flex items-center gap-2.5 text-xs font-mono text-[#111110] hover:text-[#1E5AA8] transition-colors shrink-0"
        >
          <span
            className={`hidden sm:inline transition-colors duration-700 ${
              hoveredSide === 'kanye'
                ? 'text-[#6A5338] group-hover:text-[#111110]'
                : hoveredSide === 'messi'
                ? 'text-[#315578] group-hover:text-[#0C2E52]'
                : 'text-[#66645E] group-hover:text-[#111110]'
            }`}
          >
            YouTube
          </span>
          <span className="font-medium">{PROFILE.youtubeHandle}</span>
          <img
            src={PROFILE.youtubeAvatar}
            alt="nisanx10 YouTube profile picture"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-1 ring-[#111110]/15 group-hover:scale-110 transition-transform duration-300"
          />
        </a>
      </div>

      {/* LAYER 1: Giant minimalist display typography harmonized with hover backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-start pt-[23svh] sm:pt-[13.5svh] lg:pt-[11.5svh]"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * -26px), calc(var(--py, 0) * -12px), 0)',
        }}
      >
        <div className="inline-flex flex-col items-center">
          <div
            className={`anim-wordmark-top font-display font-bold uppercase leading-[0.82] tracking-[-0.045em] text-[clamp(4.2rem,15.8vw,14.8rem)] transition-colors duration-700 ease-out ${
              hoveredSide === 'kanye'
                ? 'text-[#241A10]'
                : hoveredSide === 'messi'
                ? 'text-[#0B2D52]'
                : 'text-[#111110]'
            }`}
          >
            Nishan
          </div>
          <div
            className={`anim-wordmark-bottom self-center font-serif italic font-normal leading-[0.88] tracking-[-0.025em] text-[clamp(3.0rem,10.6vw,10.4rem)] -mt-1 sm:-mt-3 transition-colors duration-700 ease-out ${
              hoveredSide === 'kanye'
                ? 'text-[#966820]/[0.58]'
                : hoveredSide === 'messi'
                ? 'text-[#2A7EC9]/[0.52]'
                : 'text-[#111110]/[0.14]'
            }`}
          >
            Shrestha
          </div>
        </div>
      </div>

      {/* LAYER 2: Nishan's REAL background-removed cutout portrait floating freely in front */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[58px] flex justify-center items-end z-20"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * 18px), calc(var(--py, 0) * 10px), 0)',
        }}
      >
        <div className="anim-cutout-enter w-[min(86vw,480px)] sm:w-[min(58vw,500px)] lg:w-[min(42vw,540px)] max-h-[73svh] flex items-end justify-center">
          <img
            src={CUTOUT_PORTRAIT}
            alt="Nishan Shrestha"
            className="w-full h-auto max-h-[73svh] object-contain object-bottom block pointer-events-none"
          />
        </div>
      </div>

      {/* LAYER 3: Playful die-cut stickers showing fan love (NO separate Kanye/Messi page) */}
      {/* Left Sticker — Ye inspired bear with shutter shades & vinyl */}
      <div
        className="anim-sticker-left z-30 absolute left-4 sm:left-10 lg:left-[8vw] top-[10%] sm:top-[44%] lg:top-[46%] lg:-translate-y-1/2 flex flex-col items-center"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * 32px), calc(var(--py, 0) * 20px), 0)',
        }}
      >
        <button
          type="button"
          onClick={handleTapYeSticker}
          onMouseEnter={() => setHoveredSide('kanye')}
          onMouseLeave={() => setHoveredSide('none')}
          onFocus={() => setHoveredSide('kanye')}
          onBlur={() => setHoveredSide('none')}
          aria-label="Kanye West fan sticker — click for a playful nod"
          className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B87A1E] transition-transform duration-300 ease-out hover:scale-110 hover:rotate-[8deg] active:scale-95"
        >
          <div key={yePopKey} className={yePopKey > 0 ? 'anim-sticker-pop' : ''}>
            <img
              src={PROFILE.stickerYe}
              alt="Playful die-cut sticker inspired by Kanye West with white shutter shades and vinyl record"
              className="sticker-shadow h-[88px] sm:h-[168px] lg:h-[205px] w-auto object-contain block pointer-events-none"
            />
          </div>
        </button>

        {/* Quiet playful caption on hover or tap */}
        <div
          className={`mt-2 sm:mt-3 flex flex-col items-center gap-1 transition-all duration-300 ${
            hoveredSide === 'kanye' || yeNoteIdx >= 0
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 pointer-events-none'
          }`}
        >
          <span className="font-serif italic text-[11px] sm:text-xs text-[#111110] whitespace-nowrap">
            {yeNoteIdx >= 0 ? YE_NOTES[yeNoteIdx] : 'Ye fan · tap me'}
          </span>
          {yeNoteIdx >= 0 && (
            <button
              type="button"
              onClick={() => onStartMusic('track-ye-piano')}
              className="text-[10px] font-mono text-[#B87A1E] hover:text-[#111110] border-b border-[#B87A1E]/50 cursor-pointer whitespace-nowrap"
            >
              Play track →
            </button>
          )}
        </div>
      </div>

      {/* Right Sticker — Messi #10 GOAT dribbling sticker */}
      <div
        className="anim-sticker-right z-30 absolute right-4 sm:right-10 lg:right-[8vw] top-[10%] sm:top-[44%] lg:top-[46%] lg:-translate-y-1/2 flex flex-col items-center"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * 32px), calc(var(--py, 0) * -18px), 0)',
        }}
      >
        <button
          type="button"
          onClick={handleTapMessiSticker}
          onMouseEnter={() => setHoveredSide('messi')}
          onMouseLeave={() => setHoveredSide('none')}
          onFocus={() => setHoveredSide('messi')}
          onBlur={() => setHoveredSide('none')}
          aria-label="Lionel Messi fan sticker — click for a playful nod"
          className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5AA8] transition-transform duration-300 ease-out hover:scale-110 hover:-rotate-[8deg] active:scale-95"
        >
          <div key={messiPopKey} className={messiPopKey > 0 ? 'anim-sticker-pop' : ''}>
            <img
              src={PROFILE.stickerMessi}
              alt="Playful die-cut sticker of a smiling goat in a sky-blue and white number 10 jersey dribbling a football"
              className="sticker-shadow h-[88px] sm:h-[168px] lg:h-[205px] w-auto object-contain block pointer-events-none"
            />
          </div>
        </button>

        {/* Quiet playful caption on hover or tap */}
        <div
          className={`mt-2 sm:mt-3 flex flex-col items-center gap-1 transition-all duration-300 ${
            hoveredSide === 'messi' || messiNoteIdx >= 0
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 pointer-events-none'
          }`}
        >
          <span className="font-serif italic text-[11px] sm:text-xs text-[#111110] whitespace-nowrap">
            {messiNoteIdx >= 0 ? MESSI_NOTES[messiNoteIdx] : 'Messi #10 · tap me'}
          </span>
          {messiNoteIdx >= 0 && (
            <button
              type="button"
              onClick={() => onStartMusic('track-messi-gold')}
              className="text-[10px] font-mono text-[#1E5AA8] hover:text-[#111110] border-b border-[#1E5AA8]/50 cursor-pointer whitespace-nowrap"
            >
              Play track →
            </button>
          )}
        </div>
      </div>

      {/* Screen-reader & SEO primary heading */}
      <h1 className="sr-only">Nishan Shrestha — Civil Engineer &amp; Creator</h1>

      {/* Bare minimalist bottom navigation row (zero header, zero pills, zero Icons page) */}
      <nav
        aria-label="Primary navigation"
        className="anim-quiet-meta z-30 absolute bottom-0 inset-x-0 h-[58px] px-5 sm:px-12 flex items-center justify-between gap-4 text-xs sm:text-sm"
      >
        <div className="flex items-center gap-5 sm:gap-9 overflow-x-auto no-scrollbar">
          {([
            ['work', 'Work'],
            ['cv', 'CV'],
            ['streams', 'Streams'],
            ['music', 'Music'],
          ] as [PageRoute, string][]).map(([route, label]) => (
            <button
              key={route}
              type="button"
              onClick={() => onNavigate(route)}
              className="text-[#111110] hover:text-[#1E5AA8] transition-colors whitespace-nowrap shrink-0 cursor-pointer font-medium"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 sm:gap-6 shrink-0 text-xs text-[#66645E]">
          <a
            href={PROFILE.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow @nisanmessi10 on X"
            title="X (@nisanmessi10)"
            className="text-[#111110] hover:text-[#1E5AA8] transition-colors inline-flex items-center justify-center p-1"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-[15px] h-[15px]"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href={PROFILE.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join Discord server"
            title="Discord (discord.gg/gdCJCkXZ)"
            className="text-[#111110] hover:text-[#1E5AA8] transition-colors inline-flex items-center justify-center p-1"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-[18px] h-[18px]"
            >
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#DCDAD2]">|</span>
          <button
            type="button"
            onClick={() => onStartMusic()}
            className="hidden sm:inline text-[#111110] hover:text-[#1E5AA8] transition-colors whitespace-nowrap cursor-pointer"
          >
            Play Audio
          </button>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay starting animation"
            className="hidden sm:inline hover:text-[#111110] transition-colors whitespace-nowrap cursor-pointer"
          >
            Replay
          </button>
        </div>
      </nav>
    </section>
  );
}
