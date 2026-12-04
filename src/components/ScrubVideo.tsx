import {useCallback, useEffect, useRef} from 'react';

const VIDEO_URL =
  '/assets/aistudio/kling_20261204_VIDEO_Animate_2660_0_156d7b67.mp4';
const SENSITIVITY = 0.8;

export function ScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  const seekToTarget = useCallback((video: HTMLVideoElement) => {
    isSeekingRef.current = true;
    video.currentTime = targetTimeRef.current;
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const currentX = event.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }

      const timeOffset =
        (delta / window.innerWidth) * SENSITIVITY * video.duration;
      const clamped = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeOffset),
      );
      targetTimeRef.current = clamped;

      if (
        !isSeekingRef.current &&
        Math.abs(video.currentTime - targetTimeRef.current) > 0.001
      ) {
        seekToTarget(video);
      }
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [seekToTarget]);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.005) {
      seekToTarget(video);
    } else {
      isSeekingRef.current = false;
    }
  }, [seekToTarget]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'linear-gradient(to bottom, #c8030a 0%, #db030f 25%, #e80510 50%, #f00b14 75%, #ef0a15 100%)',
      }}
    >
      <div className="mobile-portrait-mask absolute inset-x-0 top-[5vh] h-[min(65vh,130vw)] max-md:landscape:inset-0 max-md:landscape:h-full md:inset-0 md:h-full">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          onSeeked={handleSeeked}
          onLoadedMetadata={handleLoadedMetadata}
          className="absolute top-0 h-full w-auto max-w-none left-1/2 -translate-x-1/2 md:left-[70%]"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 22%, black 88%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 22%, black 88%, transparent 100%)',
          }}
        />
      </div>
    </div>
  );
}
