import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  Maximize,
  RotateCcw,
  Loader2,
} from 'lucide-react';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function FilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(60);
  const soundBlockedRef = useRef(false);
  const skipToggleRef = useRef(false);

  const unlockAudio = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    setIsMuted(false);
    soundBlockedRef.current = false;
    skipToggleRef.current = true;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, []);

  const startPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    setHasStarted(true);
    setIsLoading(true);
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    setIsMuted(false);

    try {
      await video.play();
      setIsPlaying(true);
      setIsLoading(false);
      soundBlockedRef.current = false;
    } catch {
      video.muted = true;
      setIsMuted(true);
      soundBlockedRef.current = true;
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        // ignore
      }
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    startPlayback();
    const handlePlayEvent = () => startPlayback();
    window.addEventListener('play-film', handlePlayEvent);
    const unlock = () => {
      if (!soundBlockedRef.current) return;
      unlockAudio();
    };
    const gestureOpts: AddEventListenerOptions = { capture: true };
    window.addEventListener('pointerdown', unlock, gestureOpts);
    window.addEventListener('keydown', unlock, gestureOpts);
    window.addEventListener('touchstart', unlock, gestureOpts);
    return () => {
      window.removeEventListener('play-film', handlePlayEvent);
      window.removeEventListener('pointerdown', unlock, gestureOpts);
      window.removeEventListener('keydown', unlock, gestureOpts);
      window.removeEventListener('touchstart', unlock, gestureOpts);
    };
  }, [startPlayback, unlockAudio]);

  // Sync muted property directly to DOM element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (skipToggleRef.current) {
      skipToggleRef.current = false;
      return;
    }

    if (!hasStarted) {
      startPlayback();
      return;
    }

    if (soundBlockedRef.current) {
      unlockAudio();
      return;
    }

    if (video.paused) {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (video) {
      const nextMuted = !video.muted;
      video.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const clickPos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = clickPos * (duration || 60);
    if (videoRef.current && Number.isFinite(newTime)) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <section id="film" className="relative bg-bg">
      <div className="relative w-full">
        <div
          ref={containerRef}
          onClick={togglePlay}
          className="relative aspect-video w-full overflow-hidden bg-black cursor-pointer select-none group"
        >
          <video
            ref={videoRef}
            id="film-video"
            className="h-full w-full object-cover"
            poster="/film/poster.jpg"
            src="/film/story.mp4"
            autoPlay
            playsInline
            preload="auto"
            onWaiting={() => setIsLoading(true)}
            onPlaying={() => {
              setIsLoading(false);
              setIsPlaying(true);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              if (e.currentTarget.duration) {
                setDuration(e.currentTarget.duration);
              }
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
            }}
            onError={() => {
              setIsLoading(false);
            }}
          >
            <source src="/film/story.mp4" type="video/mp4" />
            <source src="/film/story_720p.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Loading Spinner */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs z-30 pointer-events-none">
              <Loader2 className="size-12 animate-spin text-gold" />
            </div>
          )}

          {/* Hero Start Splash */}
          {!hasStarted && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center bg-bg/40 text-fg z-20 transition-all duration-300 hover:bg-bg/30"
              aria-label="Play storytelling film"
            >
              <span className="mb-6 text-xs tracking-widest text-gold uppercase">
                Confidential · 1:00 · August 2026
              </span>
              <span className="grid size-20 place-items-center rounded-full border border-fg/40 bg-bg/60 backdrop-blur-sm transition-transform duration-150 group-hover:scale-105 group-hover:border-gold group-active:scale-[0.96] shadow-2xl">
                <Play className="ml-1 size-8 fill-fg text-fg group-hover:fill-gold group-hover:text-gold" />
              </span>
              <span className="mt-6 font-display text-2xl sm:text-4xl">
                The Storytelling Film
              </span>
              <span className="mt-2 max-w-md px-6 text-center text-sm text-muted">
                From physical world to phygital reality. Prepared for Universal
                Destinations &amp; Experiences.
              </span>
            </div>
          )}

          {/* Video Controls Bar */}
          {hasStarted && (
            <div
              className="absolute inset-x-0 bottom-0 z-20 flex flex-col bg-gradient-to-t from-bg via-bg/80 to-transparent px-4 pb-3 pt-8 transition-opacity duration-300 opacity-90 group-hover:opacity-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Scrubbing Progress Bar */}
              <div
                className="group/track relative h-4 w-full cursor-pointer flex items-center mb-2"
                onClick={handleSeek}
              >
                <div className="h-1 w-full bg-line/80 relative rounded-full overflow-hidden transition-all group-hover/track:h-1.5">
                  <div
                    className="h-full bg-hud transition-all duration-75"
                    style={{
                      width: duration
                        ? `${(currentTime / duration) * 100}%`
                        : '0%',
                    }}
                  />
                </div>
              </div>

              {/* Bottom Buttons & Time */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="grid size-9 place-items-center text-fg hover:text-gold transition-colors cursor-pointer"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause className="size-4" />
                    ) : (
                      <Play className="size-4 fill-current" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="grid size-9 place-items-center text-fg hover:text-gold transition-colors cursor-pointer"
                    aria-label="Restart film"
                    title="Restart from beginning"
                  >
                    <RotateCcw className="size-4" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    className="grid size-9 place-items-center text-fg hover:text-gold transition-colors cursor-pointer"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? (
                      <VolumeX className="size-4 text-muted" />
                    ) : (
                      <Volume2 className="size-4 text-hud" />
                    )}
                  </button>

                  <span className="ml-2 text-xs tabular-nums tracking-widest text-muted">
                    {formatTime(currentTime)} / {formatTime(duration || 60)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="grid size-9 place-items-center text-fg hover:text-gold transition-colors cursor-pointer"
                    aria-label="Fullscreen"
                    title="Toggle Fullscreen"
                  >
                    <Maximize className="size-4" />
                  </button>

                  <a
                    href="/film/story.mp4"
                    download="kanek-uhu-story.mp4"
                    className="grid size-9 place-items-center text-fg hover:text-gold transition-colors"
                    aria-label="Download film"
                    title="Download Storytelling Film"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Download className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 text-xs tracking-widest text-muted uppercase">
          <p>Kanek Experience Platform · Universal Horror Unleashed</p>
          <a
            href="/film/story.mp4"
            download="kanek-uhu-story.mp4"
            className="inline-flex items-center gap-2 text-gold no-underline hover:text-fg transition-colors"
          >
            <Download className="size-3.5" />
            Download film · MP4 · 1:00
          </a>
        </div>
      </div>
    </section>
  );
}
