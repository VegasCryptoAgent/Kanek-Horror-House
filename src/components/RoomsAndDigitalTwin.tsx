import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Smartphone,
  Glasses,
  Watch,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  Eye,
  Maximize2,
  X,
} from 'lucide-react';
import { SectionContainer, SectionLabel } from './Common';
import { rooms, digitalTwinPoints, platformArchitecture } from '../data';
import { Room } from '../types';

interface RoomCardProps {
  key?: string;
  room: Room;
  index: number;
  onOpenModal: (room: Room, index: number) => void;
}

function RoomCard({ room, index, onOpenModal }: RoomCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  const startTime = room.videoStartTime ?? index * 8.5;
  const endTime = room.videoEndTime ?? startTime + 8.5;
  const duration = Math.max(0.1, endTime - startTime);

  // Set up video properties on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;

      const handleLoadedData = () => {
        setIsVideoLoaded(true);
        if (video.currentTime < startTime || video.currentTime > endTime) {
          video.currentTime = startTime;
        }
      };

      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('loadedmetadata', handleLoadedData);

      if (video.readyState >= 2) {
        setIsVideoLoaded(true);
        video.currentTime = startTime;
      }

      return () => {
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('loadedmetadata', handleLoadedData);
      };
    }
  }, [startTime, endTime]);

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;

    // Ensure within range
    if (video.currentTime < startTime || video.currentTime >= endTime - 0.2) {
      video.currentTime = startTime;
    }

    const promise = video.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If browser blocked unmuted playback, force mute and retry
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    }
  }, [startTime, endTime, isMuted]);

  const stopPlayback = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      setIsPlaying(false);
      video.currentTime = startTime;
      setProgress(0);
    }
  }, [startTime]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    startPlayback();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsDragging(false);
    stopPlayback();
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.currentTime >= endTime || video.currentTime < startTime) {
      video.currentTime = startTime;
      video.play().catch(() => {});
    }

    const currentClipTime = Math.max(0, video.currentTime - startTime);
    setProgress(Math.min(100, Math.max(0, (currentClipTime / duration) * 100)));
  };

  // Scrubbing logic on mouse movement or dragging across the image
  const scrubToEvent = (clientX: number) => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const rect = container.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const targetTime = startTime + ratio * duration;
    video.currentTime = targetTime;
    setProgress(ratio * 100);

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || isHovered) {
      scrubToEvent(e.clientX);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    scrubToEvent(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      scrubToEvent(e.touches[0].clientX);
    }
  };

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  return (
    <article
      className={`group overflow-hidden border border-line bg-surface transition-all duration-300 hover:border-hud/40 ${
        index === 6 ? 'lg:col-span-3' : ''
      }`}
    >
      <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseEnter}
        onTouchMove={handleTouchMove}
        onClick={() => onOpenModal(room, index)}
        className="relative w-full aspect-video overflow-hidden bg-black cursor-pointer select-none"
      >
        {/* Background static poster image */}
        <img
          src={room.image}
          alt={room.title}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Video stream element (plays on hover/drag) */}
        <video
          ref={videoRef}
          playsInline
          muted
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onPlaying={() => setIsPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/film/story.mp4" type="video/mp4" />
          <source src="/film/story_720p.mp4" type="video/mp4" />
        </video>

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent pointer-events-none" />

        {/* Scene HUD badge overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="border border-line bg-bg/80 px-2 py-0.5 text-[10px] tracking-widest text-gold uppercase backdrop-blur-sm">
            Scene 0{index + 1}
          </span>

          {isPlaying ? (
            <span className="inline-flex items-center gap-1.5 border border-hud/50 bg-hud-dim/90 px-2 py-0.5 text-[10px] tracking-widest text-hud uppercase backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-hud animate-ping" />
              Playing Clip
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 border border-line bg-bg/70 px-2 py-0.5 text-[10px] tracking-widest text-muted uppercase backdrop-blur-sm group-hover:text-fg group-hover:border-hud/40">
              <Eye className="size-3 text-hud" />
              Hover to Play Clip
            </span>
          )}
        </div>

        {/* Floating action buttons on hover */}
        {isHovered && (
          <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleAudio}
              className="grid size-8 place-items-center rounded-full border border-line bg-bg/85 text-fg backdrop-blur-sm hover:border-hud hover:text-hud transition-colors cursor-pointer"
              title={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? (
                <VolumeX className="size-3.5" />
              ) : (
                <Volume2 className="size-3.5 text-hud" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal(room, index);
              }}
              className="grid size-8 place-items-center rounded-full border border-line bg-bg/85 text-fg backdrop-blur-sm hover:border-hud hover:text-hud transition-colors cursor-pointer"
              title="Fullscreen scene view"
            >
              <Maximize2 className="size-3.5" />
            </button>
          </div>
        )}

        {/* Scrubbing & Progress Bar on Hover / Play */}
        {isHovered && (
          <div className="absolute bottom-0 inset-x-0 h-1.5 bg-line/80 z-20">
            <div
              className="h-full bg-hud transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs tracking-widest text-gold uppercase">
            0{index + 1}
          </p>
          <span className="text-[11px] text-muted tracking-wider tabular-nums">
            {room.videoStartTime?.toFixed(1)}s - {room.videoEndTime?.toFixed(1)}s
          </span>
        </div>
        <h3 className="mt-1 font-display text-xl text-fg">{room.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{room.copy}</p>
      </div>
    </article>
  );
}

export function RoomsSection() {
  const [activeModalRoom, setActiveModalRoom] = useState<{
    room: Room;
    index: number;
  } | null>(null);

  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (activeModalRoom && modalVideoRef.current) {
      const video = modalVideoRef.current;
      const start = activeModalRoom.room.videoStartTime ?? activeModalRoom.index * 8.5;
      video.currentTime = start;
      video.play().catch(() => {});
    }
  }, [activeModalRoom]);

  const handleOpenModal = (room: Room, index: number) => {
    setActiveModalRoom({ room, index });
  };

  const handleCloseModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setActiveModalRoom(null);
  };

  return (
    <SectionContainer>
      <SectionLabel index="06">All immersive activations</SectionLabel>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="mt-4 font-display text-3xl text-fg sm:text-5xl">
            Seven rooms. One living film.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            Hover or drag your cursor across any room card below to stream its
            exact live video sequence from the story film. Click to expand into
            fullscreen scene playback.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs tracking-widest text-hud uppercase border border-hud/30 bg-hud-dim px-3 py-1.5 self-start sm:self-auto">
          <Radio className="size-3 animate-pulse text-hud" />
          <span>Interactive Scene Player Active</span>
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room, idx) => (
          <RoomCard
            key={room.title}
            room={room}
            index={idx}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>

      {/* Fullscreen Video Modal for Deep Dive Scene View */}
      {activeModalRoom && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-4xl border border-line bg-surface overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5 bg-bg">
              <div className="flex items-center gap-2.5">
                <span className="border border-gold px-2 py-0.5 text-[10px] tracking-widest text-gold uppercase">
                  Scene 0{activeModalRoom.index + 1}
                </span>
                <h3 className="font-display text-lg text-fg">
                  {activeModalRoom.room.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="grid size-8 place-items-center rounded border border-line text-muted hover:text-fg hover:border-fg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Video Player */}
            <div className="relative aspect-video bg-black">
              <video
                ref={modalVideoRef}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              >
                <source src="/film/story.mp4" type="video/mp4" />
                <source src="/film/story_720p.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Modal Description */}
            <div className="p-5 bg-surface">
              <p className="text-sm leading-relaxed text-muted">
                {activeModalRoom.room.copy}
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-muted border-t border-line pt-3">
                <span>The Exorcist: Believer Walkthrough Sequence</span>
                <span className="text-gold font-mono">
                  Timestamp: {activeModalRoom.room.videoStartTime?.toFixed(1)}s –{' '}
                  {activeModalRoom.room.videoEndTime?.toFixed(1)}s
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionContainer>
  );
}

interface ArchCardProps {
  label: string;
  items: string[];
  icons?: React.ComponentType<{ className?: string }>[];
}

function ArchCard({ label, items, icons }: ArchCardProps) {
  return (
    <div className="border border-line bg-surface p-5">
      <p className="text-xs tracking-widest text-gold uppercase">{label}</p>
      <ul className="mt-4 space-y-2">
        {items.map((item, idx) => {
          const IconComp = icons?.[idx];
          return (
            <li key={item} className="flex items-center gap-2 text-sm text-fg">
              {IconComp ? (
                <IconComp className="size-4 text-hud" />
              ) : (
                <span className="size-1.5 rounded-full bg-hud" />
              )}
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const deviceIcons = [Smartphone, Glasses, Watch];

export function DigitalTwinSection() {
  return (
    <SectionContainer id="platform" className="bg-bg-elev">
      <SectionLabel index="07">The digital twin</SectionLabel>
      <h2 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">
        A living map of the attraction.
      </h2>
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <img
          src="/stills/twin.jpg"
          alt="Digital twin wireframe of the house"
          referrerPolicy="no-referrer"
          className="aspect-video w-full object-cover"
        />
        <ul className="space-y-5">
          {digitalTwinPoints.map((point) => (
            <li key={point.title} className="border-l-2 border-hud pl-4">
              <p className="font-medium text-fg">{point.title}</p>
              <p className="mt-1 text-sm text-muted">{point.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="mt-20 font-display text-2xl text-fg">
        Platform architecture
      </h3>
      <p className="mt-2 text-sm text-muted">
        Guest devices → Kanek Cloud → live integrations.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <ArchCard
          label="Guest devices"
          items={platformArchitecture.devices}
          icons={deviceIcons}
        />
        <ArchCard label="Kanek Cloud" items={platformArchitecture.cloud} />
        <ArchCard
          label="Integrations"
          items={platformArchitecture.integrations}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border border-line bg-surface p-4">
        <span className="text-xs tracking-widest text-gold uppercase">
          Real-time data flow
        </span>
        {platformArchitecture.dataFlow.map((flow) => (
          <span
            key={flow}
            className="border border-line px-3 py-1 text-xs text-fg"
          >
            {flow}
          </span>
        ))}
      </div>
    </SectionContainer>
  );
}
