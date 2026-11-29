import {useEffect, useRef} from 'react';

const VIDEO_URL = '/media/lokopic-hero.mp4';

interface GazeNode {
  /** Normalized timestamp fraction [0..1] along the 10s loop */
  t: number;
  /** Screen X gaze [-1 = left, 0 = center, +1 = right] */
  x: number;
  /** Screen Y gaze [-1 = top, 0 = center, +1 = bottom] */
  y: number;
}

/**
 * Continuous 2D gaze trajectory mapped to /media/lokopic-hero.mp4 (10.0s).
 * Both ends (t=0.0 and t=1.0) are neutral Center so the timeline wraps seamlessly in a loop.
 */
const GAZE_NODES: GazeNode[] = [
  {t: 0.0, x: 0.0, y: 0.0}, // Center
  {t: 0.07, x: 0.35, y: 0.0}, // Center -> Right
  {t: 0.125, x: 0.9, y: -0.08}, // Right
  {t: 0.175, x: 1.0, y: -0.8}, // Top-Right
  {t: 0.225, x: 0.95, y: 0.85}, // Bottom-Right
  {t: 0.275, x: 0.55, y: 0.8}, // Bottom-Right -> Bottom
  {t: 0.325, x: 0.0, y: 0.95}, // Bottom
  {t: 0.375, x: -0.35, y: 0.05}, // Bottom -> Center-Left
  {t: 0.425, x: -0.8, y: -0.65}, // Center-Left -> Top-Left
  {t: 0.47, x: -1.0, y: -0.85}, // Top-Left
  {t: 0.525, x: -0.95, y: 0.05}, // Left
  {t: 0.575, x: -0.95, y: 0.9}, // Bottom-Left
  {t: 0.625, x: -0.7, y: 0.15}, // Bottom-Left -> Left
  {t: 0.675, x: 0.0, y: -1.0}, // Top
  {t: 0.725, x: 0.45, y: -0.75}, // Top -> Soft Top-Right
  {t: 0.775, x: 0.25, y: -0.45}, // Soft Top-Right -> Up-Center
  {t: 0.825, x: -0.4, y: -0.5}, // Soft Top-Left
  {t: 0.875, x: -0.15, y: -0.2}, // Easing to Center
  {t: 0.95, x: 0.0, y: 0.0}, // Center
  {t: 1.0, x: 0.0, y: 0.0}, // Center loop end
];

const SEEK_EPSILON = 0.003;
const MAX_SCRUB_SPEED = 6.5; // max video seconds traversed per real second

function circularDelta(from: number, to: number, duration: number): number {
  let diff = to - from;
  if (diff > duration * 0.5) diff -= duration;
  if (diff < -duration * 0.5) diff += duration;
  return diff;
}

function findBestTimestamp(
  mx: number,
  my: number,
  currentTime: number,
  duration: number,
): number {
  let bestScore = Number.POSITIVE_INFINITY;
  let bestTime = currentTime;

  for (let i = 0; i < GAZE_NODES.length - 1; i += 1) {
    const a = GAZE_NODES[i];
    const b = GAZE_NODES[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy;

    const u =
      lenSq > 0.0001
        ? Math.max(0, Math.min(1, ((mx - a.x) * dx + (my - a.y) * dy) / lenSq))
        : 0;

    const px = a.x + u * dx;
    const py = a.y + u * dy;
    const pt = (a.t + u * (b.t - a.t)) * duration;

    const distSq = (mx - px) * (mx - px) + (my - py) * (my - py);
    const circDist = Math.abs(circularDelta(currentTime, pt, duration)) / duration;
    // Gentle temporal continuity bias so the character turns smoothly along the nearest continuous path
    const score = distSq + circDist * 0.06;

    if (score < bestScore) {
      bestScore = score;
      bestTime = pt;
    }
  }

  return ((bestTime % duration) + duration) % duration;
}

export function ScrubVideo() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleReducedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = 0.05;
      }
    };

    if (reduceMotion) {
      video.addEventListener('loadedmetadata', handleReducedMetadata);
      if (video.readyState >= 1) {
        handleReducedMetadata();
      }
      return () => {
        video.removeEventListener('loadedmetadata', handleReducedMetadata);
      };
    }

    let currentTime = 0.05;
    let isSeeking = false;
    let lastSeekTarget = 0.05;
    let queuedTime = 0.05;

    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const seekTo = (time: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const clamped = Math.max(0, Math.min(video.duration - 0.005, time));
      queuedTime = clamped;

      if (isSeeking) return;
      if (Math.abs(video.currentTime - clamped) <= SEEK_EPSILON) return;

      isSeeking = true;
      lastSeekTarget = clamped;
      video.currentTime = clamped;
    };

    const handleSeeked = () => {
      if (Math.abs(lastSeekTarget - queuedTime) > SEEK_EPSILON) {
        lastSeekTarget = queuedTime;
        video.currentTime = queuedTime;
      } else {
        isSeeking = false;
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        currentTime = 0.05;
        video.currentTime = currentTime;
      }
    };

    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    const updatePointer = (clientX: number, clientY: number) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = Math.max(-1, Math.min(1, (clientX / w) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, (clientY / h) * 2 - 1));
    };

    const handleMouseMove = (event: MouseEvent) => {
      updatePointer(event.clientX, event.clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        updatePointer(event.touches[0].clientX, event.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('touchstart', handleTouchMove, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      // Framerate-independent 60fps+ smooth cursor tracking
      const pointerEase = 1 - Math.exp(-10 * dt);
      smoothX += (targetX - smoothX) * pointerEase;
      smoothY += (targetY - smoothY) * pointerEase;

      // Subtle 60fps GPU micro-parallax synchronized with gaze
      if (stageRef.current) {
        const px = (-smoothX * 12).toFixed(2);
        const py = (-smoothY * 7).toFixed(2);
        stageRef.current.style.setProperty('--parallax-x', `${px}px`);
        stageRef.current.style.setProperty('--parallax-y', `${py}px`);
      }

      if (Number.isFinite(video.duration) && video.duration > 0) {
        const duration = video.duration;
        const desiredTime = findBestTimestamp(
          smoothX,
          smoothY,
          currentTime,
          duration,
        );

        // Pure continuous motion along the shortest circular path (zero fade, zero jump)
        const diff = circularDelta(currentTime, desiredTime, duration);
        const easedStep = diff * (1 - Math.exp(-11 * dt));
        const maxStep = MAX_SCRUB_SPEED * dt;
        const clampedStep = Math.max(-maxStep, Math.min(maxStep, easedStep));

        currentTime = ((currentTime + clampedStep) % duration + duration) % duration;
        seekTo(currentTime);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none video-parallax-stage"
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-100 pointer-events-none select-none"
      />
    </div>
  );
}
