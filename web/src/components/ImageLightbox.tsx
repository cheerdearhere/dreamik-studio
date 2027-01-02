import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '../data/projects';

interface ImageLightboxProps {
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  screenshots,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null && Boolean(screenshots[activeIndex]);

  // DIG Focus Management & Body Scroll Lock
  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button so keyboard users enter the dialog immediately
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % screenshots.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, screenshots.length, onClose, onNavigate]);

  if (activeIndex === null || !screenshots[activeIndex]) return null;
  const current = screenshots[activeIndex];

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-50 overflow-y-auto overscroll-contain p-4 sm:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={current.title}
      >
        <div className="mx-auto flex min-h-full max-w-5xl items-center justify-center">
          <div
            className="relative w-full rounded-2xl border border-stone-700 bg-stone-900 p-4 text-white shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-stone-400">
                  {activeIndex + 1} / {screenshots.length}
                </p>
                <h3 className="truncate text-base font-semibold text-white">{current.title}</h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-stone-300 transition hover:bg-stone-800 hover:text-white active:scale-[0.96]"
                aria-label="닫기"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-center rounded-xl bg-stone-950/70 p-2 sm:p-4">
              <img
                src={current.src}
                alt={current.title}
                className="max-h-[70dvh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-stone-300">{current.caption}</p>
              {screenshots.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length)
                    }
                    className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-stone-700 px-3.5 py-2 text-xs font-semibold text-stone-200 transition hover:bg-stone-800 active:scale-[0.98]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    이전
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % screenshots.length)}
                    className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-stone-700 px-3.5 py-2 text-xs font-semibold text-stone-200 transition hover:bg-stone-800 active:scale-[0.98]"
                  >
                    다음
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
