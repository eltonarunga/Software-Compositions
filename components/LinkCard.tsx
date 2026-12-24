import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import {
  ArrowUpRight,
  Cpu,
  Calendar,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  AlertCircle,
  Globe,
} from 'lucide-react';
import {
  formatProjectDate,
  isRecentProject,
  getDomainFromUrl,
  copyTextToClipboard,
} from '../utils/format';

interface LinkCardProps {
  project: Project;
  index: number;
  onTagClick?: (tag: string) => void;
  onAiToolClick?: (tool: string) => void;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

const LinkCard: React.FC<LinkCardProps> = ({ project, index, onTagClick, onAiToolClick }) => {
  const { id, title, description, imageUrl, url, tags, category, createdAt, aiTools } = project;
  const isNew = Boolean(createdAt && isRecentProject(createdAt));
  const [imgError, setImgError] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const formattedDate = useMemo(() => formatProjectDate(createdAt), [createdAt]);
  const domainLabel = useMemo(() => getDomainFromUrl(url), [url]);

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const succeeded = await copyTextToClipboard(url);
    setCopyStatus(succeeded ? 'copied' : 'failed');

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      resetTimerRef.current = null;
    }, 2200);
  };

  return (
    <motion.div
      id={`composition-card-${id}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.32), ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group flex flex-col"
    >
      <div className="relative h-full bg-white border border-zinc-200/90 rounded-2xl shadow-sm hover:shadow-xl hover:border-[#06B6D4]/40 overflow-hidden transition-all duration-300 flex flex-col">
        {/* Dynamic Badges Container */}
        <div className="absolute top-3.5 left-3.5 z-20 flex flex-wrap items-center gap-1.5 pointer-events-none">
          {isNew && (
            <span className="bg-zinc-950 text-white text-[9px] font-black font-mono tracking-widest px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-[#06B6D4]" aria-hidden="true" /> NEW LAUNCH
            </span>
          )}
        </div>

        {/* Action Controls in Card Top Right */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <button
            id={`copy-btn-${id}`}
            type="button"
            onClick={handleCopyLink}
            aria-label={
              copyStatus === 'copied'
                ? `Link copied for ${title}`
                : copyStatus === 'failed'
                  ? `Could not copy link for ${title}`
                  : `Copy link for ${title}`
            }
            title={
              copyStatus === 'copied'
                ? 'Link copied!'
                : copyStatus === 'failed'
                  ? 'Copy failed — try again'
                  : 'Copy project URL'
            }
            className={`w-9 h-9 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm border shadow-sm transition-all text-xs ${
              copyStatus === 'copied'
                ? 'border-[#06B6D4] text-[#0891B2]'
                : copyStatus === 'failed'
                  ? 'border-red-300 text-red-600'
                  : 'border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:border-[#06B6D4]/50 hover:bg-white'
            }`}
          >
            {copyStatus === 'copied' ? (
              <Check className="w-4 h-4 text-[#06B6D4]" />
            ) : copyStatus === 'failed' ? (
              <AlertCircle className="w-4 h-4 text-red-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {copyStatus === 'copied'
              ? `Copied link for ${title}`
              : copyStatus === 'failed'
                ? `Failed to copy link for ${title}`
                : ''}
          </span>
        </div>

        {/* Featured Image Canvas with Grayscale Animation & Graceful Fallback */}
        <a
          id={`composition-thumb-link-${id}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Launch ${title} in new tab`}
          className="relative aspect-[16/10] overflow-hidden bg-zinc-100 border-b border-zinc-100 flex items-center justify-center cursor-pointer block"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/30 via-[#06B6D4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none" />

          {!imgError ? (
            <img
              src={imageUrl}
              alt={`${title} Preview`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover grayscale opacity-[0.9] group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-in-out"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-200 text-zinc-500 p-4 text-center">
              <ExternalLink className="w-8 h-8 text-zinc-400 mb-2" aria-hidden="true" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-600">{category}</span>
              <span className="text-sm font-bold font-display text-zinc-800 mt-1">{title}</span>
            </div>
          )}

          {/* Action icon revealing on group hover */}
          <div className="absolute bottom-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white text-zinc-950 shadow-md border border-zinc-100 flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <ArrowUpRight className="w-4 h-4 text-[#0891B2]" />
          </div>
        </a>

        {/* Card Body content */}
        <div className="p-6 flex flex-col flex-grow justify-between">
          <div>
            {/* Header row: date & category info */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] font-extrabold text-zinc-400 font-mono tracking-widest uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3" aria-hidden="true" /> {formattedDate}
              </span>
              <span className="text-[10px] font-bold text-zinc-600 bg-zinc-100 border border-zinc-200/50 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                {category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-extrabold text-zinc-950 leading-tight tracking-tight font-display">
              <a
                id={`composition-title-link-${id}`}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0891B2] transition-colors inline-flex items-center gap-1 group/title"
              >
                <span>{title}</span>
                <ArrowUpRight className="w-4 h-4 text-[#06B6D4] opacity-0 group-hover/title:opacity-100 transition-opacity flex-shrink-0" aria-hidden="true" />
              </a>
            </h3>

            {/* Description */}
            <p className="text-sm text-zinc-600 mt-2.5 font-sans font-normal leading-relaxed">
              {description}
            </p>
          </div>

          <div>
            {/* AI Tools line */}
            {aiTools && aiTools.length > 0 && (
              <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] font-bold text-zinc-800 font-mono tracking-tight">
                <Cpu className="w-3.5 h-3.5 text-[#06B6D4] flex-shrink-0" aria-hidden="true" />
                <span className="text-zinc-500">AI:</span>
                <div className="flex flex-wrap gap-1">
                  {aiTools.map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => onAiToolClick?.(tool)}
                      className="px-1.5 py-0.5 rounded bg-[#ECFEFF] hover:bg-[#CFFAFE] border border-[#CFFAFE] text-[10px] text-[#0E7490] font-semibold font-mono transition-colors"
                      title={`Filter by ${tool}`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tags cloud within card */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onTagClick?.(tag)}
                  className="text-[9px] font-bold text-zinc-500 bg-zinc-50 px-2 py-1 rounded border border-zinc-100 uppercase tracking-tight font-mono hover:bg-[#ECFEFF] hover:text-[#0E7490] hover:border-[#CFFAFE] transition-colors cursor-pointer"
                  title={`Filter by ${tag}`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Domain footer pill */}
            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
              <span className="inline-flex items-center gap-1.5 truncate">
                <Globe className="w-3 h-3 text-zinc-400 flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{domainLabel}</span>
              </span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-zinc-500 hover:text-[#0891B2] transition-colors flex-shrink-0"
                aria-label={`Open ${title} on ${domainLabel}`}
              >
                Open <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(LinkCard);
