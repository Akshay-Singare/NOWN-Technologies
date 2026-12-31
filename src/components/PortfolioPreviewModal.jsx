import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Globe, Loader2, RefreshCw, X } from 'lucide-react';

export function PortfolioPreviewModal({ open, onClose, url, title }) {
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleReload = () => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#03050c]/92 p-2 backdrop-blur-md sm:p-5"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} live preview`}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="gradient-border-card flex h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)] sm:h-[90dvh] sm:rounded-3xl"
          >
            {/* Always-Visible Responsive Browser Header */}
            <div className="flex shrink-0 flex-col gap-2 border-b border-white/15 bg-[#090e1f] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
              {/* Row 1 on mobile: URL + Title */}
              <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-start">
                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-[#050814] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 sm:ml-2 sm:flex-initial">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  <span className="truncate sm:max-w-xs md:max-w-md">{url}</span>
                </div>
              </div>

              {/* Row 2 on mobile / Right side on desktop: Always-visible actions */}
              <div className="flex shrink-0 items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleReload}
                  aria-label="Reload preview"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden md:inline">Reload</span>
                </button>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-3.5 text-xs font-semibold text-white shadow-[0_0_20px_-6px_rgba(0,212,255,0.6)] transition hover:brightness-110 sm:flex-initial"
                >
                  <span>Open Full Site</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close portfolio preview"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/15 px-3 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/25 hover:text-white"
                >
                  <X className="h-4 w-4 shrink-0" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Responsive iframe area */}
            <div className="relative min-h-0 flex-1 bg-[#070a14]">
              {loading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#070a14]/95 px-4 text-center text-slate-300">
                  <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
                  <p className="font-mono text-xs text-slate-400">
                    Loading Akshay Singare&apos;s live portfolio...
                  </p>
                </div>
              )}

              <iframe
                key={reloadKey}
                src={url}
                title={title}
                onLoad={() => setLoading(false)}
                loading="lazy"
                className="h-full w-full border-0 bg-[#070a14]"
                allow="clipboard-write"
              />
            </div>

            {/* Compact Fallback Footer */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#090e1f] px-3 py-2 text-[11px] text-slate-400 sm:px-4">
              <span className="hidden sm:inline">
                Scroll inside the frame or press Esc to close
              </span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto font-medium text-cyan-300 hover:text-cyan-200 hover:underline sm:mx-0"
              >
                Blank screen or small text? Open full site →
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
