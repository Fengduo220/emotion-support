import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ImageAsset } from '@/types/chat';

interface ImagePreviewModalProps {
  image: ImageAsset | null;
  open: boolean;
  onClose: () => void;
}

export function ImagePreviewModal({ image, open, onClose }: ImagePreviewModalProps) {
  return (
    <AnimatePresence>
      {open && image ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 px-4 py-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-5xl overflow-hidden rounded-[32px] bg-[#faf7f2] p-4 shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.22 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-500 shadow hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={image.imageUrl} alt={image.title} className="h-auto max-h-[78vh] w-full rounded-[24px] object-contain" />
            <div className="mt-4 px-2 pb-2">
              <div className="text-lg font-semibold text-ink">{image.title}</div>
              <p className="mt-2 text-sm leading-7 text-slate-600">{image.description}</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
