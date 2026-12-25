import { ChangeEvent, useEffect, useRef } from 'react';
import {
  Heart,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MusicTrack, TrackMood } from '../data/portfolioData';
import { formatDuration, PageRoute } from '../utils/portfolio';
import { SynthAudioEngine } from '../utils/audioEngine';
import { PageNav } from './PageNav';

export type RepeatMode = 'off' | 'all' | 'one';

interface MusicPlayerProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  tracks: MusicTrack[];
  filteredTracks: MusicTrack[];
  moodFilter: TrackMood;
  onChangeMoodFilter: (mood: TrackMood) => void;
  currentTrack: MusicTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  repeatMode: RepeatMode;
  favoriteTrackIds: string[];
  audioEngineRef: React.RefObject<SynthAudioEngine | null>;
  onTogglePlay: () => void;
  onSelectTrack: (trackId: string, autoPlay?: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (timeSec: number) => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onToggleShuffle: () => void;
  onCycleRepeat: () => void;
  onToggleFavorite: (trackId: string) => void;
  onUploadFile: (file: File) => void;
}

const MOODS: TrackMood[] = ['All', 'Ye Vibes', 'Stadium', 'Stream Chill', 'My Uploads'];

export function MusicPlayer({
  activeRoute,
  onNavigate,
  tracks,
  filteredTracks,
  moodFilter,
  onChangeMoodFilter,
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  muted,
  shuffle,
  repeatMode,
  favoriteTrackIds,
  audioEngineRef,
  onTogglePlay,
  onSelectTrack,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onCycleRepeat,
  onToggleFavorite,
  onUploadFile,
}: MusicPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const freqBuffer = new Uint8Array(new ArrayBuffer(48));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const barCount = 40;
      const gap = 5;
      const barWidth = Math.max(2, (w - gap * (barCount - 1)) / barCount);

      let hasLiveFft = false;
      if (isPlaying && !currentTrack.isUserUpload && audioEngineRef.current) {
        hasLiveFft = audioEngineRef.current.getFrequencyData(freqBuffer);
      }

      if (isPlaying && !prefersReduced) {
        phaseRef.current += 0.08;
      }

      for (let i = 0; i < barCount; i += 1) {
        let ratio = 0.08;
        if (hasLiveFft) {
          const val = freqBuffer[i % freqBuffer.length] || 0;
          ratio = Math.max(0.08, val / 255);
        } else if (isPlaying && !prefersReduced) {
          const wave = Math.sin(phaseRef.current + i * 0.4) * 0.36 + 0.48;
          const secondary = Math.cos(phaseRef.current * 0.65 - i * 0.25) * 0.16;
          ratio = Math.min(0.95, Math.max(0.08, wave + secondary));
        } else {
          ratio = 0.08 + Math.abs(Math.sin(i * 0.42 + 0.5)) * 0.26;
        }

        const barH = Math.max(2, ratio * h);
        const y = h - barH;
        ctx.fillStyle = isPlaying
          ? i % 5 === 0
            ? '#1E5AA8'
            : '#111110'
          : 'rgba(17, 17, 16, 0.22)';
        ctx.fillRect(i * (barWidth + gap), y, barWidth, barH);
      }

      if (isPlaying && !prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, currentTrack.id, currentTrack.isUserUpload, audioEngineRef]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
    e.target.value = '';
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const volumePct = muted ? 0 : Math.round(volume * 100);
  const isCurrentFav = favoriteTrackIds.includes(currentTrack.id);

  return (
    <section id="music" className="min-h-[100svh] bg-[#F7F6F2] text-[#111110] pt-8 sm:pt-12 pb-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <PageNav activeRoute={activeRoute} onNavigate={onNavigate} />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 mb-12 border-b border-[#DCDAD2]">
          <div>
            <p className="text-xs font-mono text-[#66645E] mb-3">
              Listening Room · Web Audio &amp; Local Files
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.03em] leading-[1.02] text-[#111110]">
              On <span className="font-serif italic font-normal text-[#66645E]">rotation</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload local audio file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 pb-0.5 border-b border-[#111110] hover:border-[#1E5AA8] hover:text-[#1E5AA8] text-xs sm:text-sm font-medium text-[#111110] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Load local audio</span>
            </button>
          </div>
        </div>

        {/* Bare Dieter Rams listening layout — zero card wrappers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* Now Playing bare console */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <div className="pb-6 border-b border-[#DCDAD2]">
              <canvas
                ref={canvasRef}
                width={440}
                height={96}
                data-testid="music-visualizer"
                aria-label="Audio frequency visualizer"
                className="w-full h-24"
              />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#66645E] mb-2">
                  {currentTrack.mood} · {currentTrack.isUserUpload ? 'Local File' : 'Synth Loop'}
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight tracking-tight text-[#111110]">
                  {currentTrack.title}
                </h2>
                <p className="text-sm text-[#52514C] mt-1.5">
                  {currentTrack.artist} · {currentTrack.albumOrContext}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(currentTrack.id)}
                aria-label={isCurrentFav ? `Remove ${currentTrack.title} from favorites` : `Save ${currentTrack.title} to favorites`}
                aria-pressed={isCurrentFav}
                className={`p-2 transition-colors cursor-pointer shrink-0 ${
                  isCurrentFav ? 'text-[#B91C1C]' : 'text-[#66645E] hover:text-[#111110]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isCurrentFav ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#66645E] max-w-[46ch]">
              {currentTrack.inspirationNote}
            </p>

            {/* Hairline scrub */}
            <div>
              <input
                type="range"
                min={0}
                max={Math.max(1, Math.floor(duration))}
                step={1}
                value={Math.min(Math.floor(currentTime), Math.floor(duration))}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Seek track position"
                className="audio-slider w-full"
                style={{
                  background: `linear-gradient(to right, #111110 ${progressPct}%, #DCDAD2 ${progressPct}%)`,
                  height: '2px',
                  borderRadius: '9999px',
                }}
              />
              <div className="mt-2.5 flex items-center justify-between text-xs font-mono text-[#66645E] tabular-nums">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(duration)}</span>
              </div>
            </div>

            {/* Bare transport controls */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={onToggleShuffle}
                aria-label={shuffle ? 'Disable shuffle' : 'Enable shuffle'}
                aria-pressed={shuffle}
                className={`p-2 transition-colors cursor-pointer ${
                  shuffle ? 'text-[#1E5AA8]' : 'text-[#66645E] hover:text-[#111110]'
                }`}
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous track"
                  className="p-2 text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  className="w-12 h-12 rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#1E5AA8] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next track"
                  className="p-2 text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onCycleRepeat}
                aria-label={`Repeat mode: ${repeatMode}. Click to change.`}
                className={`p-2 transition-colors cursor-pointer ${
                  repeatMode !== 'off' ? 'text-[#1E5AA8]' : 'text-[#66645E] hover:text-[#111110]'
                }`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="w-4 h-4" />
                ) : (
                  <Repeat className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Volume row */}
            <div className="pt-5 border-t border-[#DCDAD2] flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                className="text-[#66645E] hover:text-[#111110] transition-colors cursor-pointer"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={muted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Audio volume"
                className="audio-slider flex-1"
                style={{
                  background: `linear-gradient(to right, #111110 ${volumePct}%, #DCDAD2 ${volumePct}%)`,
                  height: '2px',
                  borderRadius: '9999px',
                }}
              />
              <span className="font-mono text-xs text-[#66645E] tabular-nums w-9 text-right">
                {volumePct}%
              </span>
            </div>
          </div>

          {/* Bare hairline tracklist */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#DCDAD2] lg:pl-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCDAD2]">
              <div
                role="tablist"
                aria-label="Filter playlist mood"
                className="flex flex-wrap items-center gap-5"
              >
                {MOODS.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    role="tab"
                    aria-selected={moodFilter === mood}
                    onClick={() => onChangeMoodFilter(mood)}
                    className={`pb-0.5 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      moodFilter === mood
                        ? 'text-[#111110] font-medium border-b border-[#111110]'
                        : 'text-[#66645E] hover:text-[#111110]'
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-[#66645E] tabular-nums">
                {tracks.length} total · {favoriteTrackIds.length} saved
              </span>
            </div>

            <div className="divide-y divide-[#DCDAD2] border-b border-[#DCDAD2]">
              {filteredTracks.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-sm text-[#66645E]">
                    No local tracks loaded yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-4 inline-flex items-center gap-2 pb-0.5 border-b border-[#111110] hover:border-[#1E5AA8] hover:text-[#1E5AA8] text-xs font-medium text-[#111110] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Choose MP3 or WAV</span>
                  </button>
                </div>
              ) : (
                filteredTracks.map((track, idx) => {
                  const isActive = track.id === currentTrack.id;
                  const isFav = favoriteTrackIds.includes(track.id);

                  return (
                    <div
                      key={track.id}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTrack(track.id, true)}
                        className="flex items-center gap-5 min-w-0 flex-1 text-left group cursor-pointer"
                      >
                        <span
                          className={`w-6 font-mono text-xs tabular-nums shrink-0 ${
                            isActive ? 'text-[#1E5AA8] font-medium' : 'text-[#66645E]'
                          }`}
                        >
                          {isActive && isPlaying ? (
                            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ) : (
                            String(idx + 1).padStart(2, '0')
                          )}
                        </span>

                        <div className="min-w-0">
                          <div
                            className={`text-sm sm:text-base transition-colors ${
                              isActive
                                ? 'font-semibold text-[#1E5AA8]'
                                : 'font-medium text-[#111110] group-hover:text-[#1E5AA8]'
                            }`}
                          >
                            {track.title}
                          </div>
                          <div className="text-xs text-[#66645E] mt-0.5">
                            {track.mood} · {track.albumOrContext}
                          </div>
                        </div>
                      </button>

                      <div className="flex items-center gap-4 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(track.id)}
                          aria-label={isFav ? `Remove ${track.title} from favorites` : `Save ${track.title} to favorites`}
                          aria-pressed={isFav}
                          className={`p-1 transition-colors cursor-pointer ${
                            isFav ? 'text-[#B91C1C]' : 'text-[#9A978E] hover:text-[#111110]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>

                        <span className="font-mono text-xs text-[#66645E] tabular-nums w-10 text-right">
                          {formatDuration(track.durationSec)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
