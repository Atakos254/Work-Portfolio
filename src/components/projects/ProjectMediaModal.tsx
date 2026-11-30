import React, { useState, useEffect } from 'react';
import {
  X, ChevronLeft, ChevronRight, Play, Camera, Film, FileText,
  Image as ImageIcon, ExternalLink
} from 'lucide-react';
import { ProjectItem, ProjectMedia } from '../../data/projects';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectMediaModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  initialIndex?: number;
}

const ThumbnailItem: React.FC<{
  media: ProjectMedia;
  index: number;
  isActive: boolean;
  onClick: () => void;
}> = ({ media, index, isActive, onClick }) => {
  const [thumbError, setThumbError] = useState(false);

  return (
    <button
      onClick={onClick}
      aria-label={`View media ${index + 1}: ${media.title}`}
      className={`relative w-12 h-8 sm:w-16 sm:h-10 rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer ${
        isActive
          ? 'border-emerald-400 ring-2 ring-emerald-500/40 scale-105 opacity-100 shadow-md'
          : 'border-neutral-700/80 opacity-60 hover:opacity-100 hover:border-neutral-500'
      }`}
    >
      <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-[10px] text-neutral-300">
        {media.type === 'video' ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-emerald-400 gap-0.5">
            <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-400/40 text-emerald-400" />
            <span className="text-[7px] sm:text-[8px] font-bold tracking-tight text-neutral-300">VIDEO</span>
          </div>
        ) : media.type === 'pdf' ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-amber-400 gap-0.5">
            <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="text-[7px] sm:text-[8px] font-bold tracking-tight text-neutral-300">PDF</span>
          </div>
        ) : thumbError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-neutral-500">
            <ImageIcon className="w-3.5 h-3.5" />
          </div>
        ) : (
          <img
            src={encodeURI(media.url)}
            alt={media.title}
            className="w-full h-full object-cover"
            onError={() => setThumbError(true)}
          />
        )}
      </div>
    </button>
  );
};

export const ProjectMediaModal: React.FC<ProjectMediaModalProps> = ({
  project,
  onClose,
  initialIndex = 0,
}) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [mediaError, setMediaError] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex, project]);

  useEffect(() => {
    setMediaError(false);
  }, [activeIndex, project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project?.media && project.media.length > 1) {
        setActiveIndex(prev => (prev + 1) % project.media!.length);
      }
      if (e.key === 'ArrowLeft' && project?.media && project.media.length > 1) {
        setActiveIndex(prev => (prev - 1 + project.media!.length) % project.media!.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, project]);

  if (!project) return null;

  const mediaList = project.media && project.media.length > 0
    ? project.media
    : [
        {
          type: 'image' as const,
          url: project.coverImage || project.imagePlaceholder,
          title: `${project.title} — Overview`,
          caption: `${project.pvArray} | ${project.inverterCapacity}`,
        },
      ];

  const currentMedia = mediaList[activeIndex] || mediaList[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || mediaList.length <= 1) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        // Swipe left -> next
        setActiveIndex(prev => (prev + 1) % mediaList.length);
      } else {
        // Swipe right -> prev
        setActiveIndex(prev => (prev - 1 + mediaList.length) % mediaList.length);
      }
    }
    setTouchStartX(null);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-neutral-950/90 backdrop-blur-md dark"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-6xl bg-neutral-900 border border-neutral-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[94vh] sm:max-h-[92vh] min-h-0"
          onClick={e => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3.5 border-b border-neutral-800 bg-neutral-900/90 text-white shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 pr-2 sm:pr-4 truncate min-w-0">
              <span className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300 font-semibold shrink-0">
                {project.category}
              </span>
              <h3 className="text-xs sm:text-base font-bold text-white truncate">
                {project.title}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {currentMedia?.url && (
                <a
                  href={encodeURI(currentMedia.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open full resolution media in new tab"
                  title="Open full resolution in new tab"
                  className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 text-[11px] sm:text-xs font-semibold transition-all shadow-sm cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">Full Res</span>
                </a>
              )}
              <Link
                to={`/projects/${project.id}`}
                onClick={onClose}
                aria-label={`View full case study for ${project.title}`}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#0f172a] hover:bg-white text-[#f8fafc] hover:text-[#090d16] active:bg-white active:text-[#090d16] border border-[#334155] hover:border-white text-[11px] sm:text-xs font-semibold transition-all shadow-sm cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Full Case Study</span>
                <span className="sm:hidden">Specs</span>
              </Link>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 sm:p-2 rounded-xl bg-[#0f172a] hover:bg-white text-[#f8fafc] hover:text-[#090d16] active:bg-white active:text-[#090d16] border border-[#334155] hover:border-white transition-all shadow-sm cursor-pointer"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Main Media Viewer Stage with Touch Swipe */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 bg-black/95 flex items-center justify-center p-2 sm:p-4 overflow-hidden group select-none min-h-0"
            style={{ minHeight: 0 }}
          >
            {currentMedia.type === 'video' ? (
              <>
                {mediaError ? (
                  <div className="flex flex-col items-center justify-center p-6 sm:p-8 text-center text-neutral-400">
                    <div className="p-3 sm:p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700 mb-3 text-emerald-400">
                      <Film className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-white mb-1">{currentMedia.title}</h4>
                    <p className="text-xs text-neutral-400 max-w-md">
                      Unable to stream video: <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded">{currentMedia.url}</code>
                    </p>
                  </div>
                ) : (
                  <video
                    key={currentMedia.url}
                    controls
                    autoPlay
                    muted
                    playsInline
                    preload="metadata"
                    className="block max-w-full max-h-full w-auto h-auto"
                    style={{ maxHeight: 'calc(92vh - 160px)' }}
                    onError={() => setMediaError(true)}
                  >
                    <source src={encodeURI(currentMedia.url)} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </>
            ) : currentMedia.type === 'pdf' ? (
              <div className="flex flex-col items-center justify-center w-full gap-3 p-2 sm:p-4" style={{ height: 'calc(92vh - 160px)' }}>
                <object
                  key={currentMedia.url}
                  data={encodeURI(currentMedia.url)}
                  type="application/pdf"
                  className="w-full flex-1 rounded-xl border border-neutral-700 shadow-2xl"
                  style={{ minHeight: 0 }}
                >
                  {/* Fallback if browser can't embed PDF */}
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-neutral-400 bg-neutral-800/60 rounded-xl p-8">
                    <div className="p-4 rounded-2xl bg-neutral-800 border border-neutral-700 text-amber-400">
                      <FileText className="w-10 h-10" />
                    </div>
                    <p className="text-sm text-neutral-300 font-semibold text-center">{currentMedia.title}</p>
                    <p className="text-xs text-neutral-500 text-center max-w-xs">Your browser could not display this PDF inline.</p>
                    <a
                      href={encodeURI(currentMedia.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open PDF
                    </a>
                  </div>
                </object>
                <a
                  href={encodeURI(currentMedia.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-200 text-xs font-semibold transition-all shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open PDF in new tab
                </a>
              </div>
            ) : (
              <>
                {mediaError ? (
                  <div className="flex flex-col items-center justify-center p-6 sm:p-8 text-center text-neutral-400">
                    <div className="p-3 sm:p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700 mb-3 text-neutral-300">
                      <ImageIcon className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-white mb-1">{currentMedia.title}</h4>
                    <p className="text-xs text-neutral-400 max-w-md">
                      Photo file location: <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded">{currentMedia.url}</code>
                    </p>
                    <p className="text-xs text-neutral-500 mt-2">
                      Drop your installation picture into the project folder to view it live here.
                    </p>
                  </div>
                ) : (
                  <img
                    key={currentMedia.url}
                    src={encodeURI(currentMedia.url)}
                    alt={currentMedia.title}
                    className="block max-w-full w-auto h-auto object-contain select-none shadow-2xl rounded-lg"
                    style={{ maxHeight: 'calc(92vh - 160px)' }}
                    onError={() => setMediaError(true)}
                  />
                )}
              </>
            )}

            {/* Prev / Next Arrows */}
            {mediaList.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(prev => (prev - 1 + mediaList.length) % mediaList.length);
                  }}
                  aria-label="Previous media"
                  className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-[#0f172a]/80 sm:bg-[#0f172a]/90 hover:bg-white active:bg-white text-[#f8fafc] hover:text-[#090d16] active:text-[#090d16] border border-[#334155] hover:border-white transition-all shadow-lg cursor-pointer z-10"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(prev => (prev + 1) % mediaList.length);
                  }}
                  aria-label="Next media"
                  className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-[#0f172a]/80 sm:bg-[#0f172a]/90 hover:bg-white active:bg-white text-[#f8fafc] hover:text-[#090d16] active:text-[#090d16] border border-[#334155] hover:border-white transition-all shadow-lg cursor-pointer z-10"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </>
            )}

            {/* Media Type Badge in corner */}
            <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-neutral-900/80 backdrop-blur-md border border-neutral-700 text-[11px] sm:text-xs font-semibold text-neutral-200 flex items-center gap-1.5 pointer-events-none">
              {currentMedia.type === 'video' ? (
                <>
                  <Film className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                  <span>Video ({activeIndex + 1}/{mediaList.length})</span>
                </>
              ) : currentMedia.type === 'pdf' ? (
                <>
                  <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                  <span>PDF ({activeIndex + 1}/{mediaList.length})</span>
                </>
              ) : (
                <>
                  <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400" />
                  <span>Photo ({activeIndex + 1}/{mediaList.length})</span>
                </>
              )}
            </div>
          </div>

          {/* Caption & Navigation Drawer */}
          <div className="p-3 sm:px-5 sm:py-3.5 bg-neutral-900 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0">
            <div className="flex-1 min-w-0 pr-1 sm:pr-2">
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5 truncate">{currentMedia.title}</h4>
              {currentMedia.caption && (
                <p className="text-[11px] sm:text-xs text-neutral-400 leading-relaxed line-clamp-2">{currentMedia.caption}</p>
              )}
            </div>

            {/* Thumbnail selector */}
            {mediaList.length > 1 && (
              <div
                className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full w-full sm:w-auto py-1 px-0.5 shrink-0 no-scrollbar touch-pan-x"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
              >
                {mediaList.map((m, idx) => (
                  <ThumbnailItem
                    key={idx}
                    media={m}
                    index={idx}
                    isActive={activeIndex === idx}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
