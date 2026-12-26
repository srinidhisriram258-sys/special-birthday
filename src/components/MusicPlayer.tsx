import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { Volume2, VolumeX, Music, Play, Pause, Upload, ChevronUp, AlertCircle } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { romanticSynth } from '../utils/romanticAudioSynth';
import { MusicVisualizer3D } from './MusicVisualizer3D';

export const START_TIME_SECONDS = 13; // 00:13

export interface MusicPlayerHandle {
  startFromSpecialMoment: () => void;
}

interface MusicPlayerProps {
  started: boolean;
  onFirstUserGesture?: () => void;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(({ started }, ref) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.7);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [trackTitle, setTrackTitle] = useState<string>(birthdayConfig.music.trackTitle);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isSynthActive, setIsSynthActive] = useState<boolean>(false);
  const [needsUserTapPrompt, setNeedsUserTapPrompt] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const pendingStartTimeRef = useRef<number | null>(START_TIME_SECONDS);
  const hasStartedOnceRef = useRef<boolean>(false);
  const playInFlightRef = useRef<boolean>(false);
  const isSynthActiveRef = useRef<boolean>(false);

  useEffect(() => {
    isSynthActiveRef.current = isSynthActive;
  }, [isSynthActive]);

  // Initialize single persistent HTMLAudioElement at app level
  useEffect(() => {
    const audio = new Audio();
    audio.src = birthdayConfig.music.defaultAudioPath;
    audio.loop = false; // Handled manually so track loops back to 00:13 (START_TIME_SECONDS)
    audio.preload = 'auto';
    audio.volume = volume;
    audioRef.current = audio;

    const applyPendingOffset = () => {
      if (
        pendingStartTimeRef.current !== null &&
        Number.isFinite(audio.duration) &&
        audio.duration > pendingStartTimeRef.current
      ) {
        audio.currentTime = pendingStartTimeRef.current;
        setCurrentTime(pendingStartTimeRef.current);
        pendingStartTimeRef.current = null;
      }
    };

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setAudioError(null);
      applyPendingOffset();
    };
    const onCanPlay = () => {
      setAudioError(null);
      applyPendingOffset();
    };
    const onPlaying = () => {
      setIsPlaying(true);
      setNeedsUserTapPrompt(false);
    };
    const onPause = () => {
      if (!isSynthActiveRef.current) {
        setIsPlaying(false);
      }
    };
    const onEnded = () => {
      // Loop back to 00:13 (START_TIME_SECONDS) seamlessly
      const loopPoint =
        Number.isFinite(audio.duration) && audio.duration > START_TIME_SECONDS
          ? START_TIME_SECONDS
          : 0;
      audio.currentTime = loopPoint;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    };
    const onError = () => {
      setIsPlaying(false);
      setDuration(0);
      setCurrentTime(0);
      setAudioError(
        'Audio file not found at public/assets/neeyum-naanum.mp3. Add your MP3 file or upload audio below.'
      );
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      romanticSynth.stop();
    };
  }, []);

  const playAudio = useCallback(
    async (seekToSpecialMoment: boolean = false) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (playInFlightRef.current || !audio.paused) return;

      romanticSynth.stop();
      setIsSynthActive(false);

      if (audio.error || audioError) {
        setExpanded(true);
        setIsPlaying(false);
        return;
      }

      if (seekToSpecialMoment && !hasStartedOnceRef.current) {
        if (
          audio.readyState >= 1 &&
          Number.isFinite(audio.duration) &&
          audio.duration > START_TIME_SECONDS
        ) {
          audio.currentTime = START_TIME_SECONDS;
          setCurrentTime(START_TIME_SECONDS);
          pendingStartTimeRef.current = null;
        } else {
          pendingStartTimeRef.current = START_TIME_SECONDS;
        }
      }

      playInFlightRef.current = true;
      try {
        audio.volume = isMuted ? 0 : volume;
        await audio.play();
        hasStartedOnceRef.current = true;
        setIsPlaying(true);
        setNeedsUserTapPrompt(false);
        setAudioError(null);
      } catch (err) {
        setIsPlaying(false);
        if (err instanceof DOMException && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
          setNeedsUserTapPrompt(true);
        } else {
          setExpanded(true);
          setAudioError(
            'Unable to load public/assets/neeyum-naanum.mp3. Place the MP3 in public/assets/ or upload a file.'
          );
        }
      } finally {
        playInFlightRef.current = false;
      }
    },
    [audioError, isMuted, volume]
  );

  // Expose synchronous gesture-triggered playback for PIN unlock
  useImperativeHandle(
    ref,
    () => ({
      startFromSpecialMoment: () => {
        playAudio(true);
      },
    }),
    [playAudio]
  );

  // If browser blocked autoplay after unlock, retry on the very next direct user tap/keypress
  useEffect(() => {
    if (!needsUserTapPrompt) return;

    const handleNextGesture = () => {
      playAudio(true);
    };

    window.addEventListener('pointerdown', handleNextGesture, { once: true });
    window.addEventListener('keydown', handleNextGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleNextGesture);
      window.removeEventListener('keydown', handleNextGesture);
    };
  }, [needsUserTapPrompt, playAudio]);

  // Fallback attempt if user entered Surprise via another path without PIN gesture
  useEffect(() => {
    if (
      started &&
      !isPlaying &&
      !audioError &&
      !hasStartedOnceRef.current &&
      !playInFlightRef.current &&
      !needsUserTapPrompt
    ) {
      playAudio(true);
    }
  }, [started, isPlaying, audioError, needsUserTapPrompt, playAudio]);

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    romanticSynth.stop();
    setIsSynthActive(false);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio(!hasStartedOnceRef.current);
    }
  };

  const handlePlaySynthPreview = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    romanticSynth.start(isMuted ? 0 : volume);
    setIsSynthActive(true);
    setIsPlaying(true);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : newVol;
    }
    if (isSynthActive) {
      romanticSynth.setVolume(isMuted ? 0 : newVol);
    }
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.volume = nextMuted ? 0 : volume;
    }
    if (isSynthActive) {
      romanticSynth.setVolume(nextMuted ? 0 : volume);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = parseFloat(e.target.value);
    setCurrentTime(seekTime);
    if (audioRef.current && !audioError) {
      audioRef.current.currentTime = seekTime;
    }
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !audioRef.current) return;

    romanticSynth.stop();
    setIsSynthActive(false);
    pendingStartTimeRef.current = null;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const fileUrl = URL.createObjectURL(file);
    objectUrlRef.current = fileUrl;

    audioRef.current.src = fileUrl;
    audioRef.current.volume = isMuted ? 0 : volume;
    audioRef.current
      .play()
      .then(() => {
        hasStartedOnceRef.current = true;
        setAudioError(null);
        setIsPlaying(true);
        setNeedsUserTapPrompt(false);
        setTrackTitle(file.name.replace(/\.[^/.]+$/, ''));
      })
      .catch(() => {
        setIsPlaying(false);
        setAudioError('Could not play the selected audio file.');
      });
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <>
      {/* Minimal Tap-to-Play Fallback Prompt when browser blocks autoplay */}
      {needsUserTapPrompt && !isPlaying && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[150] pointer-events-auto">
          <button
            type="button"
            onClick={() => playAudio(true)}
            className="px-4 py-2 rounded-full glass-panel-glow border border-[#D8B18C]/60 text-xs sm:text-sm font-medium text-[#FFF4F7] shadow-[0_0_25px_rgba(232,62,145,0.45)] animate-pulse cursor-pointer whitespace-nowrap"
          >
            Tap to play our song ❤️
          </button>
        </div>
      )}

      <div className="fixed top-4 right-4 z-50 flex flex-col items-end">
        {/* Mini Toggle Button + Animated Equalizer */}
        <div className="flex items-center gap-2">
          {isPlaying && !isSynthActive && !audioError && (
            <div
              className="flex items-end gap-[3px] h-6 px-2.5 bg-black/45 backdrop-blur-md rounded-full border border-pink-500/30 py-1.5 shadow-[0_0_12px_rgba(255,42,141,0.25)]"
              aria-label="Audio equalizer"
            >
              <span className="w-1 bg-pink-500 rounded-full animate-bounce [animation-delay:0ms] h-3"></span>
              <span className="w-1 bg-rose-400 rounded-full animate-bounce [animation-delay:150ms] h-4"></span>
              <span className="w-1 bg-amber-300 rounded-full animate-bounce [animation-delay:300ms] h-2.5"></span>
              <span className="w-1 bg-pink-400 rounded-full animate-bounce [animation-delay:75ms] h-3.5"></span>
            </div>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-xl border cursor-pointer ${
              isPlaying
                ? 'bg-[#D4AF70]/25 border-[#E8C98B]/70 text-[#E8C98B] shadow-[0_0_20px_rgba(212,175,112,0.5)]'
                : 'bg-[#070707]/60 border-[#C8CDD5]/25 text-[#C8CDD5] hover:border-[#D4AF70]/50'
            }`}
            title="Music Controls"
            aria-label="Toggle Music Player"
          >
            <Music className={`w-5 h-5 ${isPlaying ? 'animate-pulse text-[#E8C98B]' : ''}`} />
          </button>
        </div>

        {/* Short Romantic Phrase below the player */}
        {(isPlaying || expanded) && !isSynthActive && !audioError && (
          <p className="mt-1 px-2.5 py-0.5 rounded-full bg-[#070707]/65 backdrop-blur-md border border-[#D4AF70]/35 font-handwriting text-xs sm:text-sm text-[#E8C98B] tracking-wide shadow-sm pointer-events-none">
            Neeyum Naanum Anbe ❤️
          </p>
        )}

        {/* Expanded Floating Music Controls */}
        {expanded && (
          <div className="mt-2 w-72 sm:w-80 p-4 rounded-2xl glass-panel-glow text-[#F8F6F0] shadow-2xl border border-[#D4AF70]/50 backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? 'bg-[#E8C98B] animate-ping' : audioError ? 'bg-amber-400' : 'bg-[#C8CDD5]/50'
                  }`}
                ></span>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8C98B] truncate">
                  {isSynthActive ? 'Synth Preview (MP3 missing)' : trackTitle}
                </p>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="text-[#C8CDD5] hover:text-white p-1 cursor-pointer"
                aria-label="Collapse music player"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>

            {!isSynthActive && !audioError && (
              <MusicVisualizer3D audioElement={audioRef.current} isPlaying={isPlaying} />
            )}

            {audioError && (
              <div className="mb-3 p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-left">
                <div className="flex items-start gap-2 text-[11px] text-amber-200 leading-relaxed">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                  <span>{audioError}</span>
                </div>
                {!isSynthActive && (
                  <button
                    type="button"
                    onClick={handlePlaySynthPreview}
                    className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-pink-300 hover:text-pink-200 underline"
                  >
                    Play Gentle Synth Preview Instead
                  </button>
                )}
              </div>
            )}

            {!isSynthActive && !audioError && duration > 0 && (
              <div className="mb-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  aria-label="Audio progress"
                />
                <div className="flex justify-between text-[10px] text-white/50 mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full btn-neon-pink flex items-center justify-center text-white"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <button
                  onClick={toggleMute}
                  className="text-white/70 hover:text-pink-300 transition-colors p-1"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  aria-label="Volume"
                />
              </div>

              <div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1 text-[11px] px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-pink-200 border border-white/15 transition-all"
                  title="Select a custom audio file from your device"
                >
                  <Upload className="w-3 h-3" />
                  <span>Audio</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleCustomAudioUpload}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
});

MusicPlayer.displayName = 'MusicPlayer';
