import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  INITIAL_TRACKS,
  MusicTrack,
  TrackMood,
} from './data/portfolioData';
import {
  filterTracks,
  formatRouteHash,
  getNextTrackIndex,
  PageRoute,
  parseRouteFromHash,
  safeClampVolume,
  safeReadStringArray,
  safeWriteStringArray,
} from './utils/portfolio';
import { SynthAudioEngine } from './utils/audioEngine';
import { HomeStage } from './components/HomeStage';
import { WorkSection } from './components/WorkSection';
import { CvSection } from './components/CvSection';
import { StreamsSocialSection } from './components/StreamsSocialSection';
import { MusicPlayer, RepeatMode } from './components/MusicPlayer';
import { MiniPlayer } from './components/MiniPlayer';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';

const STORAGE_FAV_TRACKS = 'nishan_fav_tracks_v1';

const ROUTE_LABELS: Record<PageRoute, string> = {
  home: 'Nishan Shrestha',
  work: 'Selected Work',
  cv: 'Curriculum Vitae',
  streams: 'Streams · @nisanx10',
  music: 'Listening Room',
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : 'home'
  );
  const [transitionState, setTransitionState] = useState<{ active: boolean; label: string; key: number }>({
    active: false,
    label: '',
    key: 0,
  });

  const [tracks, setTracks] = useState<MusicTrack[]>(INITIAL_TRACKS);
  const [moodFilter, setMoodFilter] = useState<TrackMood>('All');
  const [currentTrackId, setCurrentTrackId] = useState<string>(INITIAL_TRACKS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(INITIAL_TRACKS[0].durationSec);
  const [volume, setVolume] = useState(0.72);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [miniDismissed, setMiniDismissed] = useState(true);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const [favoriteTrackIds, setFavoriteTrackIds] = useState<string[]>(() =>
    safeReadStringArray(STORAGE_FAV_TRACKS)
  );

  const audioEngineRef = useRef<SynthAudioEngine | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const createdUrlsRef = useRef<string[]>([]);
  const navTimerRef = useRef<number | null>(null);
  const navEndTimerRef = useRef<number | null>(null);

  if (!audioEngineRef.current && typeof window !== 'undefined') {
    audioEngineRef.current = new SynthAudioEngine();
  }

  const currentTrackIndex = Math.max(
    0,
    tracks.findIndex((t) => t.id === currentTrackId)
  );
  const currentTrack = tracks[currentTrackIndex] || tracks[0];
  const filteredTracks = useMemo(
    () => filterTracks(tracks, moodFilter),
    [tracks, moodFilter]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setActiveRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.style.backgroundColor = '#F7F6F2';
    document.body.style.backgroundColor = '#F7F6F2';
  }, []);

  const navigateTo = useCallback(
    (route: PageRoute) => {
      if (route === activeRoute) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setActiveRoute(route);
        window.location.hash = formatRouteHash(route);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      if (navEndTimerRef.current) window.clearTimeout(navEndTimerRef.current);

      setTransitionState((prev) => ({
        active: true,
        label: ROUTE_LABELS[route],
        key: prev.key + 1,
      }));

      navTimerRef.current = window.setTimeout(() => {
        setActiveRoute(route);
        window.location.hash = formatRouteHash(route);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 220);

      navEndTimerRef.current = window.setTimeout(() => {
        setTransitionState((prev) => ({ ...prev, active: false }));
      }, 540);
    },
    [activeRoute]
  );

  useEffect(() => {
    audioEngineRef.current?.setVolume(volume, muted);
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = muted ? 0 : volume;
      htmlAudioRef.current.muted = muted;
    }
  }, [volume, muted]);

  useEffect(() => {
    safeWriteStringArray(STORAGE_FAV_TRACKS, favoriteTrackIds);
  }, [favoriteTrackIds]);

  useEffect(() => {
    const engine = audioEngineRef.current;
    const urls = createdUrlsRef.current;
    return () => {
      engine?.stop();
      urls.forEach((url) => URL.revokeObjectURL(url));
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      if (navEndTimerRef.current) window.clearTimeout(navEndTimerRef.current);
    };
  }, []);

  const stopAllEngines = useCallback(() => {
    audioEngineRef.current?.stop();
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
  }, []);

  const startPlaybackForTrack = useCallback(
    (track: MusicTrack, resetPosition: boolean) => {
      if (track.isUserUpload && track.audioUrl && htmlAudioRef.current) {
        audioEngineRef.current?.stop();
        if (htmlAudioRef.current.src !== track.audioUrl) {
          htmlAudioRef.current.src = track.audioUrl;
        }
        if (resetPosition) {
          htmlAudioRef.current.currentTime = 0;
        }
        htmlAudioRef.current.volume = muted ? 0 : volume;
        void htmlAudioRef.current.play().catch(() => {});
      } else if (track.synth && audioEngineRef.current) {
        htmlAudioRef.current?.pause();
        audioEngineRef.current.setVolume(volume, muted);
        audioEngineRef.current.start(track.synth, resetPosition);
      }
    },
    [muted, volume]
  );

  const handleSelectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const target = tracks.find((t) => t.id === trackId);
      if (!target) return;

      const isSame = target.id === currentTrackId;
      setCurrentTrackId(target.id);
      setDuration(target.durationSec);
      if (!isSame) setCurrentTime(0);

      if (autoPlay) {
        setIsPlaying(true);
        setMiniDismissed(false);
        startPlaybackForTrack(target, !isSame);
      }
    },
    [tracks, currentTrackId, startPlaybackForTrack]
  );

  const handleNext = useCallback(() => {
    const nextIdx = getNextTrackIndex(currentTrackIndex, tracks.length, shuffle, 1);
    const nextTrack = tracks[nextIdx];
    if (nextTrack) {
      setCurrentTrackId(nextTrack.id);
      setDuration(nextTrack.durationSec);
      setCurrentTime(0);
      if (isPlaying) startPlaybackForTrack(nextTrack, true);
    }
  }, [currentTrackIndex, tracks, shuffle, isPlaying, startPlaybackForTrack]);

  const handlePrev = useCallback(() => {
    if (currentTime > 4) {
      setCurrentTime(0);
      if (currentTrack.isUserUpload && htmlAudioRef.current) {
        htmlAudioRef.current.currentTime = 0;
      } else if (currentTrack.synth && audioEngineRef.current) {
        audioEngineRef.current.seekBySeconds(0, currentTrack.synth.bpm);
      }
      return;
    }
    const prevIdx = getNextTrackIndex(currentTrackIndex, tracks.length, false, -1);
    const prevTrack = tracks[prevIdx];
    if (prevTrack) {
      setCurrentTrackId(prevTrack.id);
      setDuration(prevTrack.durationSec);
      setCurrentTime(0);
      if (isPlaying) startPlaybackForTrack(prevTrack, true);
    }
  }, [currentTime, currentTrack, currentTrackIndex, tracks, isPlaying, startPlaybackForTrack]);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      stopAllEngines();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      setMiniDismissed(false);
      startPlaybackForTrack(currentTrack, false);
    }
  }, [isPlaying, stopAllEngines, startPlaybackForTrack, currentTrack]);

  const handleSeek = useCallback(
    (timeSec: number) => {
      const clamped = Math.min(duration, Math.max(0, timeSec));
      setCurrentTime(clamped);
      if (currentTrack.isUserUpload && htmlAudioRef.current) {
        htmlAudioRef.current.currentTime = clamped;
      } else if (currentTrack.synth && audioEngineRef.current) {
        audioEngineRef.current.seekBySeconds(clamped, currentTrack.synth.bpm);
      }
    },
    [duration, currentTrack]
  );

  useEffect(() => {
    if (!isPlaying || currentTrack.isUserUpload) return;

    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 1;
        if (next >= duration) {
          if (repeatMode === 'one') {
            audioEngineRef.current?.seekBySeconds(0, currentTrack.synth?.bpm || 90);
            return 0;
          }
          if (repeatMode === 'all' || currentTrackIndex < tracks.length - 1 || shuffle) {
            window.setTimeout(() => handleNext(), 0);
            return 0;
          }
          stopAllEngines();
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    isPlaying,
    currentTrack,
    duration,
    repeatMode,
    currentTrackIndex,
    tracks.length,
    shuffle,
    handleNext,
    stopAllEngines,
  ]);

  const handleUploadFile = useCallback(
    (file: File) => {
      const objectUrl = URL.createObjectURL(file);
      createdUrlsRef.current.push(objectUrl);
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      const newTrack: MusicTrack = {
        id: `upload-${Date.now()}`,
        title: cleanName,
        artist: 'Local Audio',
        albumOrContext: file.type || 'Uploaded audio file',
        mood: 'My Uploads',
        durationSec: 180,
        palette: ['#1E5AA8', '#0E1724'],
        inspirationNote: 'Loaded directly from your device inside the browser — never uploaded to a server.',
        audioUrl: objectUrl,
        isUserUpload: true,
      };
      setTracks((prev) => [newTrack, ...prev]);
      setMoodFilter('My Uploads');
      setCurrentTrackId(newTrack.id);
      setCurrentTime(0);
      setDuration(180);
      setIsPlaying(true);
      setMiniDismissed(false);

      window.setTimeout(() => {
        if (htmlAudioRef.current) {
          audioEngineRef.current?.stop();
          htmlAudioRef.current.src = objectUrl;
          htmlAudioRef.current.volume = muted ? 0 : volume;
          void htmlAudioRef.current.play().catch(() => {});
        }
      }, 40);
    },
    [muted, volume]
  );

  const handleToggleFavorite = useCallback((trackId: string) => {
    setFavoriteTrackIds((prev) =>
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [...prev, trackId]
    );
  }, []);

  const handleStartMusicFromHome = useCallback(
    (trackId?: string) => {
      const target = trackId ? tracks.find((t) => t.id === trackId) || currentTrack : currentTrack;
      if (trackId && target.id !== currentTrackId) {
        setCurrentTrackId(target.id);
        setDuration(target.durationSec);
        setCurrentTime(0);
      }
      setMiniDismissed(false);
      setIsPlaying(true);
      startPlaybackForTrack(target, Boolean(trackId && target.id !== currentTrackId));
      navigateTo('music');
    },
    [tracks, currentTrack, currentTrackId, startPlaybackForTrack, navigateTo]
  );

  return (
    <div
      className={`min-h-screen bg-[#F7F6F2] text-[#111110] ${
        !miniDismissed && activeRoute !== 'home' && activeRoute !== 'music' ? 'pb-12' : ''
      }`}
    >
      {/* Hidden HTML5 audio element for local user-uploaded audio files */}
      <audio
        ref={htmlAudioRef}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            setTracks((prev) =>
              prev.map((t) =>
                t.id === currentTrackId ? { ...t, durationSec: el.duration } : t
              )
            );
          }
        }}
        onTimeUpdate={(e) => {
          if (currentTrack.isUserUpload) {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onEnded={() => {
          if (repeatMode === 'one' && htmlAudioRef.current) {
            htmlAudioRef.current.currentTime = 0;
            void htmlAudioRef.current.play();
          } else {
            handleNext();
          }
        }}
      />

      <PageTransition
        key={transitionState.key}
        active={transitionState.active}
        label={transitionState.label}
      />

      <main key={activeRoute} className={activeRoute === 'home' ? '' : 'anim-page-enter'}>
        {activeRoute === 'home' && (
          <HomeStage
            onNavigate={navigateTo}
            onStartMusic={handleStartMusicFromHome}
          />
        )}

        {activeRoute === 'work' && (
          <WorkSection activeRoute={activeRoute} onNavigate={navigateTo} />
        )}

        {activeRoute === 'cv' && (
          <CvSection
            activeRoute={activeRoute}
            onNavigate={navigateTo}
            onOpenCvModal={() => setCvModalOpen(true)}
          />
        )}

        {activeRoute === 'streams' && (
          <StreamsSocialSection
            activeRoute={activeRoute}
            onNavigate={navigateTo}
          />
        )}

        {activeRoute === 'music' && (
          <MusicPlayer
            activeRoute={activeRoute}
            onNavigate={navigateTo}
            tracks={tracks}
            filteredTracks={filteredTracks}
            moodFilter={moodFilter}
            onChangeMoodFilter={setMoodFilter}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            muted={muted}
            shuffle={shuffle}
            repeatMode={repeatMode}
            favoriteTrackIds={favoriteTrackIds}
            audioEngineRef={audioEngineRef}
            onTogglePlay={handleTogglePlay}
            onSelectTrack={handleSelectTrack}
            onPrev={handlePrev}
            onNext={handleNext}
            onSeek={handleSeek}
            onVolumeChange={(v) => {
              const clamped = safeClampVolume(v);
              setVolume(clamped);
              if (clamped > 0 && muted) setMuted(false);
            }}
            onToggleMute={() => setMuted((prev) => !prev)}
            onToggleShuffle={() => setShuffle((prev) => !prev)}
            onCycleRepeat={() =>
              setRepeatMode((prev) =>
                prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'
              )
            }
            onToggleFavorite={handleToggleFavorite}
            onUploadFile={handleUploadFile}
          />
        )}
      </main>

      {activeRoute !== 'home' && <Footer onNavigate={navigateTo} />}

      <MiniPlayer
        visible={!miniDismissed && activeRoute !== 'music'}
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onOpenMusic={() => navigateTo('music')}
        onDismiss={() => setMiniDismissed(true)}
      />

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
