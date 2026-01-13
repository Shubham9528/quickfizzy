
import React from 'react';

interface StorySectionProps {
  onReadMore?: () => void;
}

const StorySection: React.FC<StorySectionProps> = ({ onReadMore }) => {
  return (
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative z-10 grid grid-cols-2 gap-8">
            <div className="space-y-8">
                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white group">
                    <img src="https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Process" />
                </div>
                <div className="p-12 bg-fizzy-citrus rounded-[4rem] shadow-2xl flex flex-col items-center justify-center text-center rotate-3 hover:rotate-0 transition-transform">
                    <span className="text-4xl mb-4">✨</span>
                    <h5 className="font-display uppercase tracking-[0.1em] text-sm">Small Batches</h5>
                </div>
            </div>
            <div className="space-y-8 pt-12">
                <div className="p-12 bg-fizzy-berry rounded-[4rem] shadow-2xl flex flex-col items-center justify-center text-center text-white -rotate-3 hover:rotate-0 transition-transform">
                    <span className="text-4xl mb-4">🍹</span>
                    <h5 className="font-display uppercase tracking-[0.1em] text-sm">Full Flavor</h5>
                </div>
                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white group">
                    <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Vibe" />
                </div>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-fizzy-mint/5 -rotate-6 rounded-[10rem] -z-0"></div>
        </div>

        <div className="space-y-12 order-1 lg:order-2">
          <div className="flex items-center gap-4">
            <div className="w-16 h-1 bg-fizzy-berry rounded-full"></div>
            <span className="text-fizzy-deep uppercase font-black tracking-[0.5em] text-[11px]">The Philosophy</span>
          </div>

          <h2 className="text-7xl md:text-9xl font-display text-fizzy-deep leading-[0.85]">
            Drink <br/><span className="text-fizzy-mint">Loud</span>. <br/>Live <span className="text-fizzy-berry">Bright</span>.
          </h2>

          <div className="space-y-8 text-3xl text-fizzy-deep/70 leading-relaxed font-handwritten">
            <p className="sketch-underline inline-block">
              "We believe that celebration doesn't need a proof. It needs a palate."
            </p>
            <p className="text-lg font-sans font-semibold text-fizzy-deep/50 leading-loose">
              QuickFizzy was founded on a simple premise: a drink should be an experience, not a side effect. We combine botanical complexity with high-carbonation joy.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <button 
              onClick={onReadMore}
              className="bg-fizzy-deep text-white px-12 py-6 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-fizzy-berry hover:-translate-y-1 transition-all"
            >
              Read The Story
            </button>
            <button className="bg-white border-4 border-fizzy-deep text-fizzy-deep px-12 py-6 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-slate-50 transition-all">Sustainability</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorySection;
