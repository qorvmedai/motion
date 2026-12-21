import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  Film,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  projectDemos,
  getProjectVideoSrc,
  type ProjectDemo,
} from '../data/projectDemosData';

type FilterType = 'All' | 'Widescreen' | 'Social';

export function ProjectsDemoSection() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeId, setActiveId] = useState<string>(projectDemos[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const filteredDemos =
    filter === 'All'
      ? projectDemos
      : projectDemos.filter((item) => item.category === filter);

  const activeDemo: ProjectDemo =
    filteredDemos.find((item) => item.id === activeId) ?? filteredDemos[0] ?? projectDemos[0];

  const activeIndex = filteredDemos.findIndex((item) => item.id === activeDemo.id);

  useEffect(() => {
    if (!filteredDemos.some((item) => item.id === activeId) && filteredDemos[0]) {
      setActiveId(filteredDemos[0].id);
      setIsPlaying(false);
    }
  }, [filter, activeId, filteredDemos]);

  function selectDemo(demo: ProjectDemo, autoPlay = true) {
    setActiveId(demo.id);
    setIsPlaying(autoPlay);
    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      el.load();
      if (autoPlay) {
        el.play().catch(() => {
          setIsPlaying(false);
        });
      }
    });
  }

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const el = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (el) {
      el.muted = next;
    }
  }

  function stepReel(direction: -1 | 1) {
    if (filteredDemos.length === 0) return;
    const nextIndex = (activeIndex + direction + filteredDemos.length) % filteredDemos.length;
    selectDemo(filteredDemos[nextIndex], true);
  }

  return (
    <section
      id="demos"
      className="relative overflow-hidden border-b border-white/10 bg-[#07050F] py-12 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-[#7C3AED]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A8FF00] uppercase">
            Live Project Reels
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
            Watch Real Motion Deliverables
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            Explore {projectDemos.length} commercial motion reels, product launches, and vertical
            social ads. All client identities remain confidential while you preview the exact
            production quality.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-9">
          {(['All', 'Widescreen', 'Social'] as FilterType[]).map((tab) => {
            const count =
              tab === 'All'
                ? projectDemos.length
                : projectDemos.filter((d) => d.category === tab).length;
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#A8FF00] text-[#07050F] shadow-[0_0_24px_rgba(168,255,0,0.3)]'
                    : 'border border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {tab === 'Widescreen' && <Monitor className="h-3.5 w-3.5" aria-hidden="true" />}
                {tab === 'Social' && <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />}
                {tab === 'All' && <Film className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{tab === 'All' ? 'All Reels' : tab === 'Widescreen' ? '16:9 Widescreen' : 'Vertical Social'}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive ? 'bg-[#07050F]/15 text-[#07050F]' : 'bg-white/10 text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Cinema Stage */}
        <div className="glass-panel-lime mt-6 overflow-hidden rounded-2xl p-2 sm:mt-8 sm:rounded-3xl sm:p-3">
          <div className="relative overflow-hidden rounded-xl bg-[#04020A] sm:rounded-2xl">
            <div className="relative flex aspect-video w-full items-center justify-center bg-[#04020A]">
              <video
                ref={videoRef}
                key={activeDemo.id}
                muted={isMuted}
                playsInline
                loop
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onClick={togglePlay}
                className={`h-full w-full cursor-pointer ${
                  activeDemo.aspect === '9:16' ? 'object-contain' : 'object-cover'
                }`}
              >
                <source src={getProjectVideoSrc(activeDemo.fileName)} type="video/mp4" />
              </video>

              {/* Center Play Overlay when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={`Play ${activeDemo.title}`}
                  className="group absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px] transition-opacity hover:bg-black/25"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#A8FF00] text-[#07050F] shadow-[0_0_40px_rgba(168,255,0,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
                  </span>
                </button>
              )}

              {/* Top-left Active Reel Badge */}
              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-[#07050F]/80 px-3 py-1.5 backdrop-blur-md">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? 'animate-pulse bg-[#A8FF00]' : 'bg-zinc-400'
                  }`}
                />
                <span className="font-mono text-[11px] font-medium text-white">
                  {activeDemo.aspect} • {activeDemo.category}
                </span>
              </div>
            </div>

            {/* Cinema Control Bar */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0A0714]/95 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="min-w-0">
                <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                  {activeDemo.title}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">{activeDemo.summary}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepReel(-1)}
                  aria-label="Previous project reel"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-[#A8FF00]/50 hover:text-[#A8FF00]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#A8FF00] px-4 py-2 text-xs font-bold text-[#07050F] transition-transform hover:scale-[1.03]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-[#A8FF00]/50 hover:text-[#A8FF00]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#A8FF00]" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => stepReel(1)}
                  aria-label="Next project reel"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-[#A8FF00]/50 hover:text-[#A8FF00]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Reel Selector Strip (Swipeable on Mobile, 5-Col Grid on Desktop) */}
        <div className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 lg:grid-cols-5 md:overflow-visible md:pb-0">
          {filteredDemos.map((demo, idx) => {
            const isSelected = demo.id === activeDemo.id;
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => selectDemo(demo, true)}
                className={`group relative w-44 shrink-0 snap-start overflow-hidden rounded-xl border text-left transition-all duration-300 md:w-auto ${
                  isSelected
                    ? 'border-[#A8FF00] bg-[#151029] shadow-[0_0_24px_-6px_rgba(168,255,0,0.45)] -translate-y-0.5'
                    : 'border-white/10 bg-[#0D091A] hover:-translate-y-1 hover:border-[#7C3AED]/60'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#05030B]">
                  <video
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  >
                    <source src={getProjectVideoSrc(demo.fileName)} type="video/mp4" />
                  </video>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07050F] via-transparent to-transparent"
                  />

                  <span className="absolute top-2 left-2 rounded bg-[#07050F]/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {isSelected ? (
                    <span className="absolute right-2 bottom-2 flex items-end gap-0.5 rounded bg-[#A8FF00] px-1.5 py-1">
                      <span className="h-2 w-0.5 animate-bounce bg-[#07050F]" />
                      <span className="h-3 w-0.5 animate-pulse bg-[#07050F]" />
                      <span className="h-1.5 w-0.5 animate-bounce bg-[#07050F]" />
                    </span>
                  ) : (
                    <span className="absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#A8FF00] group-hover:text-[#07050F]">
                      <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div className="p-2.5">
                  <p className="truncate font-display text-xs font-semibold text-white">
                    {demo.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                    {demo.aspect} • {demo.category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Google Drive Full Archive CTA */}
        <div className="mt-8 flex flex-col items-center justify-center text-center">
          <a
            href={siteConfig.integrations.drivePortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A8FF00]/45 bg-[#A8FF00]/10 px-6 py-3 text-sm font-semibold text-[#A8FF00] transition-all duration-200 hover:scale-[1.02] hover:bg-[#A8FF00] hover:text-[#07050F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8FF00]"
          >
            Check out some of our client&apos;s videos
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
