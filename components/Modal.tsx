import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  idPrefix: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  maxWidthClassName?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  descriptionId?: string;
}

let activeModalCount = 0;
let previousBodyOverflow = '';

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  idPrefix,
  title,
  subtitle,
  icon,
  maxWidthClassName = 'max-w-3xl',
  children,
  footer,
  descriptionId,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    if (activeModalCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeModalCount += 1;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      activeModalCount = Math.max(0, activeModalCount - 1);
      if (activeModalCount === 0) {
        document.body.style.overflow = previousBodyOverflow;
      }
      previouslyFocusedRef.current?.focus?.();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id={`${idPrefix}-overlay`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${idPrefix}-title`}
          aria-describedby={descriptionId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          <motion.div
            id={`${idPrefix}-content`}
            initial={{ scale: 0.96, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 16, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className={`relative bg-white rounded-3xl shadow-2xl w-full ${maxWidthClassName} max-h-[85vh] flex flex-col overflow-hidden border border-zinc-200 z-10`}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/70">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-zinc-950 text-white rounded-xl shadow-sm flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <h2
                    id={`${idPrefix}-title`}
                    className="text-lg sm:text-xl font-bold font-display text-zinc-950"
                  >
                    {title}
                  </h2>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                id={`${idPrefix}-close-btn`}
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label={`Close ${title} dialog`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {children}

            {/* Footer */}
            {footer}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
