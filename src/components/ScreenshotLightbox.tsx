import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

interface ScreenshotLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ScreenshotLightbox({ image, onClose }: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot preview: ${image.title}`}
        >
          <motion.button
            type="button"
            aria-label="Close screenshot preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#211B32]/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E5DEF4]/40 bg-[#FAF9FF] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E5DEF4] bg-white px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#211B32] sm:text-base">
                  {image.title}
                </h3>
                <p className="truncate text-xs text-[#5A5368]">{image.caption}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DEF4] bg-[#FAF9FF] text-[#211B32] transition-colors hover:bg-[#F1EDFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B46C1]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-auto bg-[#12101A] p-3 sm:p-5">
              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
