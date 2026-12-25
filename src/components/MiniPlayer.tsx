import { Pause, Play, SkipForward, X } from 'lucide-react';
import { MusicTrack } from '../data/portfolioData';
import { formatDuration } from '../utils/portfolio';

interface MiniPlayerProps {
  visible: boolean;
  track: MusicTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onOpenMusic: () => void;
  onDismiss: () => void;
}

export function MiniPlayer({
  visible,
  track,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onOpenMusic,
  onDismiss,
}: MiniPlayerProps) {
  if (!visible) return null;

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside
      aria-label="Active audio mini player"
      className="no-print fixed bottom-0 inset-x-0 z-40 h-11 bg-[#F7F6F2]/95 backdrop-blur-sm text-[#111110] border-t border-[#DCDAD2]"
    >
      <div className="h-px w-full bg-transparent -mt-px">
        <div
          className="h-px bg-[#111110] transition-[width] duration-150"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-10 flex items-center justify-between gap-4 text-xs">
        <button
          type="button"
          onClick={onOpenMusic}
          className="flex items-center gap-3 min-w-0 hover:text-[#1E5AA8] transition-colors text-left cursor-pointer"
        >
          <span className="font-medium truncate">{track.title}</span>
          <span className="font-mono text-[#66645E] tabular-nums shrink-0 hidden sm:inline">
            {formatDuration(currentTime)} / {formatDuration(duration)}
          </span>
        </button>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="hover:text-[#1E5AA8] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Skip to next track"
            className="text-[#66645E] hover:text-[#111110] transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss mini player"
            className="text-[#66645E] hover:text-[#111110] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
