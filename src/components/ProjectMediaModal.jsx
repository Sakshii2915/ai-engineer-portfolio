import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon, Play, FileText } from 'lucide-react';

export default function ProjectMediaModal({
  isOpen,
  onClose,
  projectName,
  video = null,
  pdf = null,
  screenshots = [],
  initialTab = 'screenshots',
  activeIndex = 0,
  onSelectIndex,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (activeTab === 'screenshots' && screenshots.length > 1) {
        if (e.key === 'ArrowLeft') {
          onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
        }
        if (e.key === 'ArrowRight') {
          onSelectIndex((activeIndex + 1) % screenshots.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeTab, activeIndex, screenshots.length, onClose, onSelectIndex]);

  if (!isOpen || (!screenshots.length && !video)) return null;

  const current = screenshots[activeIndex] || screenshots[0];
  const padIndex = String(activeIndex + 1).padStart(2, '0');
  const padTotal = String(screenshots.length).padStart(2, '0');

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} media viewer`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl border border-line bg-surface shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 md:px-6 py-3 border-b border-line bg-panel">
          <div className="flex items-center gap-3 font-mono text-xs">
            {activeTab === 'video' ? (
              <Play className="w-4 h-4 text-lime-acid" aria-hidden="true" />
            ) : (
              <ImageIcon className="w-4 h-4 text-lime-acid" aria-hidden="true" />
            )}
            <span className="text-ink font-semibold uppercase tracking-wider">
              {projectName} // {activeTab === 'video' ? 'WALKTHROUGH VIDEO' : 'LOCAL VERIFICATION CAPTURES'}
            </span>
            {activeTab === 'screenshots' && screenshots.length > 0 && (
              <span className="text-muted">
                [{padIndex}/{padTotal}]
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {pdf && (
              <a
                href={pdf.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-lime-acid/60 bg-obsidian text-lime-acid hover:bg-lime-acid hover:text-obsidian font-mono text-[11px] transition-colors"
                title={pdf.title || 'Open exported PDF report'}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">VIEW PDF REPORT</span>
              </a>
            )}
            {activeTab === 'screenshots' && current && (
              <a
                href={current.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-line bg-obsidian text-ink/80 hover:border-lime-acid hover:text-lime-acid font-mono text-[11px] transition-colors"
                title="Open full-size image in new tab"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">FULL SIZE</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="p-1.5 border border-line bg-obsidian text-muted hover:text-ink hover:border-lime-acid transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mode Tabs (when both video and screenshots exist) */}
        {video && screenshots.length > 0 && (
          <div className="flex border-b border-line bg-obsidian font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setActiveTab('video')}
              className={`inline-flex items-center gap-2 px-4 py-2 border-r border-line transition-colors ${
                activeTab === 'video'
                  ? 'bg-lime-acid text-obsidian font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface'
              }`}
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WALKTHROUGH VIDEO {video.duration ? `(${video.duration})` : ''}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('screenshots')}
              className={`inline-flex items-center gap-2 px-4 py-2 border-r border-line transition-colors ${
                activeTab === 'screenshots'
                  ? 'bg-lime-acid text-obsidian font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SCREENSHOTS ({screenshots.length})</span>
            </button>
          </div>
        )}

        {/* Main Content Stage */}
        {activeTab === 'video' && video ? (
          <div className="bg-obsidian flex-1 min-h-0 flex flex-col justify-center p-3 md:p-5 overflow-hidden">
            <video
              key={video.src}
              src={video.src}
              controls
              playsInline
              preload="metadata"
              className="w-full max-h-[65vh] border border-line bg-black object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>
            {video.title && (
              <p className="mt-3 font-mono text-xs text-ink/90">
                <span className="text-lime-acid mr-2">MP4:</span>
                {video.title}
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="relative bg-obsidian flex-1 min-h-0 flex items-center justify-center p-3 md:p-5 overflow-hidden">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[60vh] w-auto object-contain border border-line"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex - 1 + screenshots.length) % screenshots.length)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 border border-line bg-panel/90 text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % screenshots.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 border border-line bg-panel/90 text-ink hover:border-lime-acid hover:text-lime-acid transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Thumbnail Strip */}
            <div className="border-t border-line bg-panel px-4 md:px-6 py-4 space-y-3">
              <p className="font-mono text-xs text-ink/90 leading-relaxed">
                <span className="text-lime-acid mr-2">{padIndex}.</span>
                {current.caption}
              </p>

              {screenshots.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {screenshots.map((shot, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onSelectIndex(idx)}
                        className={`border overflow-hidden transition-colors text-left ${
                          isActive
                            ? 'border-lime-acid ring-1 ring-lime-acid'
                            : 'border-line opacity-70 hover:opacity-100 hover:border-lime-acid/50'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          className="w-full h-12 md:h-14 object-cover object-top bg-obsidian"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
