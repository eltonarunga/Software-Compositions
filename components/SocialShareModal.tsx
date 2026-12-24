import React, { useState, useEffect, useRef } from 'react';
import { Share2, Copy, Check, ExternalLink, Globe, Sparkles, AlertCircle } from 'lucide-react';
import Modal from './Modal';
import { copyTextToClipboard } from '../utils/format';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalCompositions: number;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

const SocialShareModal: React.FC<SocialShareModalProps> = ({
  isOpen,
  onClose,
  totalCompositions,
}) => {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [canNativeShare, setCanNativeShare] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  const shareTitle = 'Software Compositions by EArunga – Software Architect & AI Innovator';
  const shareText = `Explore Software Compositions by Elton Arunga (@E_Arunga) – A curated portfolio of ${totalCompositions} impactful full-stack applications, AI prototypes, and Web3 architectures.`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://github.com/eltonarunga';

  useEffect(() => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      setCanNativeShare(true);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setCopyStatus('idle');
    }
  }, [isOpen]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    setCopyStatus(ok ? 'copied' : 'failed');
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User cancelled or system dialog unavailable
      }
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const shareOptions = [
    {
      id: 'share-x',
      name: 'X (Twitter)',
      color: 'bg-zinc-950 text-white hover:bg-zinc-800',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      url: `https://x.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      id: 'share-linkedin',
      name: 'LinkedIn',
      color: 'bg-[#0077b5] text-white hover:bg-[#006097]',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764.784.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      id: 'share-whatsapp',
      name: 'WhatsApp',
      color: 'bg-[#25D366] text-white hover:bg-[#20ba5a]',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.507 14.307l-.009.075c-.338.163-2.002.985-2.313 1.099-.31.114-.537.164-.764-.176-.226-.341-.884-1.1-1.082-1.326-.197-.227-.396-.254-.734-.09-.338.164-1.428.526-2.72-0.627-.998-.89-1.671-1.99-1.867-2.33-.198-.34-.022-.524.148-.687.153-.148.339-.386.508-.579.17-.193.226-.33.339-.55.113-.22.057-.413-.028-.584-.085-.17-.764-1.842-1.047-2.522-.275-.662-.556-.572-.765-.583-.198-.01-.424-.012-.65-.012-.226 0-.594.085-.905.424-.311.34-1.187 1.16-1.187 2.827 0 1.668 1.215 3.28 1.385 3.507.17.227 2.392 3.652 5.795 5.122.81.35 1.442.559 1.934.715.813.258 1.552.222 2.137.135.652-.098 2.002-.818 2.285-1.608.283-.79.283-1.468.198-1.608-.085-.14-.311-.227-.65-.39zm-5.467 7.693c-2.007 0-3.876-.56-5.474-1.528l-.392-.234-4.068 1.066 1.085-3.967-.257-.409a10.96 10.96 0 01-1.684-5.836c0-6.075 4.945-11.02 11.025-11.02 2.943 0 5.71 1.147 7.79 3.228 2.08 2.08 3.225 4.847 3.225 7.79 0 6.075-4.945 11.02-11.025 11.02z" />
        </svg>
      ),
      url: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
    },
    {
      id: 'share-telegram',
      name: 'Telegram',
      color: 'bg-[#229ED9] text-white hover:bg-[#1e8cc0]',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.536-.196 1.006.128.833.945z" />
        </svg>
      ),
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      idPrefix="social-share"
      title="Share Portfolio"
      subtitle="SOCIAL SHARE CARD & LINK"
      maxWidthClassName="max-w-xl"
      icon={<Share2 className="w-5 h-5 text-[#06B6D4]" />}
      footer={
        <div className="p-4 sm:p-5 border-t border-zinc-100 bg-zinc-50/70 flex items-center justify-between gap-3">
          <a
            href="/og-image.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-zinc-950 font-mono inline-flex items-center gap-1.5 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>View Banner (1200×630)</span>
            <ExternalLink className="w-3 h-3 text-zinc-400" />
          </a>
          <button
            id="social-share-done-btn"
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-zinc-200 hover:bg-zinc-300 text-zinc-900 font-semibold text-xs rounded-xl transition-colors"
          >
            Done
          </button>
        </div>
      }
    >
      <div className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1 tags-scrollbar">
        {/* Live Preview Card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
              OpenGraph &amp; Twitter Card Preview
            </span>
            <span className="text-[10px] text-zinc-400">1200 × 630</span>
          </div>

          <div
            id="share-card-preview"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 p-5 sm:p-6 text-white shadow-lg relative overflow-hidden select-none"
          >
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-[#06B6D4]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-zinc-700/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/80 text-[10px] font-mono font-bold tracking-widest text-[#06B6D4] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
                  Software Architect
                </div>
                <span className="text-[11px] font-mono text-zinc-400">@eltonarunga</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight leading-snug">
                  Software Compositions <span className="text-zinc-400 font-light">by</span> EArunga
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1.5 line-clamp-2">
                  A curated portfolio of {totalCompositions} impactful full-stack applications, AI prototypes, and Web3 architectures.
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                    Web3 • AI/ML • SaaS
                  </span>
                  <span className="text-[#06B6D4] font-semibold">
                    {totalCompositions} Compositions
                  </span>
                </div>
                <span className="text-zinc-500">github.com/eltonarunga</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Copy Section */}
        <div className="space-y-2">
          <label
            htmlFor="share-url-input"
            className="block text-xs font-bold text-zinc-700 font-mono uppercase tracking-wider"
          >
            Portfolio Link
          </label>
          <div className="flex items-center gap-2">
            <input
              id="share-url-input"
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.currentTarget.select()}
              className="flex-1 min-w-0 px-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-xs sm:text-sm font-mono text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/30 focus:border-[#06B6D4]"
            />
            <button
              id="copy-share-url-btn"
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold hover:bg-zinc-800 transition-all shadow-sm active:scale-95 flex-shrink-0"
              aria-label="Copy portfolio link to clipboard"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-[#06B6D4]" />
                  <span>Copied!</span>
                </>
              ) : copyStatus === 'failed' ? (
                <>
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span>Failed</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          {copyStatus === 'failed' && (
            <p className="text-[11px] text-rose-600 font-sans" role="alert">
              Could not access clipboard automatically. Select the link above and copy it manually.
            </p>
          )}
        </div>

        {/* Social Channels Strip */}
        <div className="space-y-3">
          <p className="text-xs font-bold text-zinc-700 font-mono uppercase tracking-wider">
            Share directly on social platforms
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {shareOptions.map(option => (
              <a
                key={option.id}
                id={option.id}
                href={option.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl font-medium text-xs shadow-sm transition-all active:scale-95 ${option.color}`}
              >
                {option.icon}
                <span>{option.name}</span>
              </a>
            ))}
          </div>

          {canNativeShare && (
            <button
              id="native-share-btn"
              type="button"
              onClick={handleNativeShare}
              className="w-full mt-2 py-2.5 px-4 rounded-xl border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Share2 className="w-4 h-4 text-[#0891B2]" />
              <span>More Share Options (System Dialog)</span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default SocialShareModal;
