import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Play } from 'lucide-react';
import {
  PROFILE,
  STREAM_REPLAYS,
  StreamCategory,
  StreamReplay,
} from '../data/portfolioData';
import { filterStreams, PageRoute } from '../utils/portfolio';
import { PageNav } from './PageNav';

interface StreamsSocialSectionProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const STREAM_FILTERS: StreamCategory[] = ['All', 'Football', 'Chess', 'Sports', 'Music'];

export function StreamsSocialSection({
  activeRoute,
  onNavigate,
}: StreamsSocialSectionProps) {
  const [streamFilter, setStreamFilter] = useState<StreamCategory>('All');
  const [activeStream, setActiveStream] = useState<StreamReplay>(STREAM_REPLAYS[0]);
  const [copiedX, setCopiedX] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const playerRef = useRef<HTMLDivElement | null>(null);

  const visibleStreams = filterStreams(STREAM_REPLAYS, streamFilter);

  const handleSelectStream = (stream: StreamReplay) => {
    setActiveStream(stream);
    if (playerRef.current) {
      playerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleCopy = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback handled silently
    }
    setter(true);
    window.setTimeout(() => setter(false), 2000);
  };

  return (
    <section id="streams" className="min-h-[100svh] bg-[#F7F6F2] text-[#111110] pt-8 sm:pt-12 pb-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-10">
        <PageNav activeRoute={activeRoute} onNavigate={onNavigate} />

        {/* Editorial masthead */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 mb-10 sm:mb-12 border-b border-[#111110]">
          <div>
            <p className="text-xs font-mono text-[#66645E] mb-3">
              YouTube Live · X · Discord
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.0] text-[#111110]">
              Streams <span className="font-serif italic font-normal text-[#66645E]">&amp;</span> socials
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs sm:text-sm">
            <a
              href={PROFILE.youtubeStreamsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pb-0.5 border-b border-[#111110] hover:border-[#1E5AA8] hover:text-[#1E5AA8] font-medium text-[#111110] transition-colors whitespace-nowrap"
            >
              <span>{PROFILE.youtubeHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pb-0.5 border-b border-[#DCDAD2] hover:border-[#111110] text-[#52514C] hover:text-[#111110] transition-colors whitespace-nowrap"
            >
              <span>X {PROFILE.twitterHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pb-0.5 border-b border-[#DCDAD2] hover:border-[#111110] text-[#52514C] hover:text-[#111110] transition-colors whitespace-nowrap"
            >
              <span>Discord</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left 8 cols: Real embedded YouTube player + real @nisanx10 stream archive */}
          <div className="lg:col-span-8">
            {/* Active Embedded YouTube Stream Player */}
            <div ref={playerRef} className="scroll-mt-8">
              <div className="aspect-[16/9] w-full bg-[#111110] overflow-hidden">
                <iframe
                  key={activeStream.videoId}
                  src={`https://www.youtube.com/embed/${activeStream.videoId}?rel=0`}
                  title={activeStream.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0 block"
                />
              </div>

              <div className="py-6 border-b border-[#DCDAD2] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#66645E] tabular-nums mb-2">
                    <span className="text-[#B87A1E] font-medium">Now showing</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStream.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStream.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStream.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStream.views}</span>
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#111110]">
                    {activeStream.title}
                  </h2>
                </div>

                <a
                  href={activeStream.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#111110] border-b border-[#111110] hover:text-[#1E5AA8] hover:border-[#1E5AA8] pb-0.5 whitespace-nowrap shrink-0 self-start transition-colors"
                >
                  <span>Open on YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Underline filter bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCDAD2]">
              <div
                role="tablist"
                aria-label="Filter YouTube streams"
                className="flex flex-wrap items-center gap-5"
              >
                {STREAM_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={streamFilter === cat}
                    onClick={() => setStreamFilter(cat)}
                    className={`pb-0.5 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      streamFilter === cat
                        ? 'text-[#111110] font-medium border-b border-[#111110]'
                        : 'text-[#66645E] hover:text-[#111110]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs font-mono text-[#66645E] tabular-nums">
                {visibleStreams.length} streams
              </span>
            </div>

            {/* Real @nisanx10 stream archive grid with real thumbnails (cardless) */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-9">
              {visibleStreams.map((stream) => {
                const isSelected = activeStream.videoId === stream.videoId;
                return (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => handleSelectStream(stream)}
                    className="group text-left cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5AA8]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#181816]">
                      <img
                        src={stream.thumbnailUrl}
                        alt={stream.title}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                          isSelected ? 'opacity-90' : ''
                        }`}
                      />
                      <span className="absolute bottom-2 right-2 bg-[#111110]/85 text-[#F7F6F2] text-[10px] font-mono tabular-nums px-1.5 py-0.5">
                        {stream.duration}
                      </span>
                      {isSelected && (
                        <span className="absolute top-2 left-2 bg-[#F7F6F2] text-[#111110] text-[10px] font-mono font-medium px-1.5 py-0.5 inline-flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                          <span>Playing</span>
                        </span>
                      )}
                    </div>

                    <div className="pt-3 pb-3 border-b border-[#E5E3DC]">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#66645E] tabular-nums mb-1">
                        <span>{stream.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{stream.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{stream.views}</span>
                      </div>
                      <h3
                        className={`font-display font-semibold text-sm sm:text-base leading-snug transition-colors line-clamp-2 ${
                          isSelected
                            ? 'text-[#1E5AA8]'
                            : 'text-[#111110] group-hover:text-[#1E5AA8]'
                        }`}
                      >
                        {stream.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 cols: Real YouTube, X (@nisanmessi10), and Discord panels (zero boxes, hairlines only) */}
          <aside className="lg:col-span-4 lg:border-l lg:border-[#DCDAD2] lg:pl-10 divide-y divide-[#DCDAD2]">
            {/* YouTube @nisanx10 */}
            <div className="pb-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#66645E] mb-4">
                YouTube Channel
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 group"
                  aria-label="Open @nisanx10 on YouTube"
                >
                  <img
                    src={PROFILE.youtubeAvatar}
                    alt="nisanx10 YouTube profile picture"
                    className="w-16 h-16 rounded-full object-cover ring-1 ring-[#111110]/10 group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-xl tracking-tight text-[#111110]">
                    {PROFILE.youtubeName}
                  </h2>
                  <p className="text-xs font-mono text-[#1E5AA8]">
                    {PROFILE.youtubeHandle}
                  </p>
                  <p className="text-[11px] font-mono text-[#66645E] mt-0.5 tabular-nums">
                    {PROFILE.youtubeStats}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#52514C]">
                {PROFILE.youtubeBio}
              </p>
              <a
                href={PROFILE.youtubeStreamsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#111110] border-b border-[#111110] hover:text-[#1E5AA8] hover:border-[#1E5AA8] pb-0.5 transition-colors"
              >
                <span>All live streams</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* X / Twitter @nisanmessi10 */}
            <div className="py-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#66645E] mb-3">
                Twitter / X
              </p>
              <h2 className="font-display font-bold text-2xl tracking-tight text-[#111110]">
                {PROFILE.twitterHandle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52514C]">
                Match reactions, football takes, stream schedules, and daily thoughts.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6 text-xs sm:text-sm">
                <a
                  href={PROFILE.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#111110] border-b border-[#111110] hover:text-[#1E5AA8] hover:border-[#1E5AA8] pb-0.5 transition-colors"
                >
                  <span>Follow on X</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.twitterHandle, setCopiedX)}
                  className="inline-flex items-center gap-1.5 text-[#66645E] hover:text-[#111110] transition-colors cursor-pointer"
                >
                  {copiedX ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E5AA8]" aria-hidden="true" />
                      <span className="text-[#1E5AA8]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy handle</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Discord Server */}
            <div className="pt-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#66645E] mb-3">
                Discord Community
              </p>
              <h2 className="font-display font-bold text-2xl tracking-tight text-[#111110]">
                Hang out live
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52514C]">
                Join the server for chess games, watchalong voice chats, and stream notifications.
              </p>
              <p className="mt-2 text-xs font-mono text-[#66645E]">
                {PROFILE.discordLabel}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6 text-xs sm:text-sm">
                <a
                  href={PROFILE.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#111110] border-b border-[#111110] hover:text-[#1E5AA8] hover:border-[#1E5AA8] pb-0.5 transition-colors"
                >
                  <span>Join Discord</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.discordUrl, setCopiedDiscord)}
                  className="inline-flex items-center gap-1.5 text-[#66645E] hover:text-[#111110] transition-colors cursor-pointer"
                >
                  {copiedDiscord ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E5AA8]" aria-hidden="true" />
                      <span className="text-[#1E5AA8]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy invite</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
