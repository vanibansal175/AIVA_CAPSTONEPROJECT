import React from 'react';
import { Quote, Sparkles } from 'lucide-react';

export default function StudioNote({ artisanName = '', studioName = '', profilePhoto = '' }) {
  const isDemoMode = sessionStorage.getItem('aiva_demo_seller') === 'true';
  const displayName = isDemoMode ? 'Master Rameshwaram & Meera Devi' : (artisanName || 'Artisan Maker');
  const displayStudio = isDemoMode
    ? 'Fifth-Generation Handloom & Terracotta Artisans • Varanasi'
    : (studioName || 'Handcrafted Studio');
  const displayPhoto = isDemoMode
    ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    : profilePhoto;
  return (
    <aside 
      className="w-full relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-artisan-bg to-artisan-surface/60 p-6 sm:p-8 border border-artisan-border shadow-warm"
      aria-label="Studio Note from Artisan"
    >
      {/* Decorative Background Quote Watermark */}
      <div className="absolute right-4 bottom-2 text-artisan-border/40 pointer-events-none select-none">
        <Quote className="w-24 h-24 sm:w-32 sm:h-32 rotate-180" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
        
        {/* Artisan Avatar */}
        <div className="shrink-0 relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ring-4 ring-tertiary/40 overflow-hidden shadow-warm bg-artisan-surface flex items-center justify-center">
            {displayPhoto ? (
              <img
                src={displayPhoto}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-serif font-bold text-xl text-primary">
                {displayName.slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Note Content */}
        <div className="flex-1">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <span className="text-[11px] uppercase tracking-widest font-bold text-secondary">
              Studio Note • Master Craftsman
            </span>
          </div>

          <blockquote className="font-serif italic text-base sm:text-lg text-primary leading-relaxed mb-4">
            "Every craft carries the heartbeat of generations. We honor the soil, the loom, and the steady hand that turns humble raw elements into timeless, soulful art."
          </blockquote>

          <div>
            <p className="font-serif font-bold text-sm sm:text-base text-neutral">
              {displayName}
            </p>
            <p className="text-xs text-neutral-muted">
              {displayStudio}
            </p>
          </div>
        </div>

      </div>
    </aside>
  );
}
