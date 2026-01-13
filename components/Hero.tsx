
import React from 'react';

interface HeroProps {
  onMenuClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  return (
    <div className="relative min-h-screen flex items-center pt-32 lg:pt-40 pb-20 overflow-hidden animate-bg-shift">
      {/* Dynamic Color Splashes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-fizzy-mint/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-fizzy-berry/15 blur-[100px] rounded-full"></div>
      <div className="absolute top-[20%] right-[5%] w-[30vw] h-[30vw] bg-fizzy-citrus/20 blur-[100px] rounded-full animate-spin-slow"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-10 lg:space-y-14">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/40 backdrop-blur-md rounded-full border border-fizzy-deep/10">
            <span className="animate-fizz">🫧</span>
            <span className="text-fizzy-deep font-bold text-[12px] uppercase tracking-[0.4em]">Zero Proof. Infinite Vibes.</span>
          </div>
          
          <div className="relative max-w-[80%] md:max-w-[70%] lg:max-w-none">
            <h1 className="text-8xl md:text-9xl lg:text-[11rem] font-display leading-[0.8] tracking-tight text-fizzy-deep break-words">
              The <span className="text-fizzy-mint">Cool</span> <br />
              <span className="text-fizzy-berry">Rebel.</span>
            </h1>
          </div>
          
          <div className="space-y-6">
            <p className="text-3xl lg:text-4xl text-fizzy-deep/80 max-w-lg leading-relaxed font-handwritten">
              "aaah... the taste of my backyard luscious guavas or the sweet smell of ripe mangoes" 
            </p>
            <p className="text-xl font-sans font-medium text-fizzy-deep/60 max-w-md">
              Artisanal botanicals meet small-batch fizzes. Crafting moments that spark joy.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 pt-4">
            <button 
              onClick={onMenuClick}
              className="group relative bg-fizzy-deep text-white px-14 py-7 rounded-[2.5rem] font-bold uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(15,45,38,0.2)]"
            >
                <span className="relative z-10">See The Menu</span>
                <div className="absolute inset-0 bg-fizzy-berry opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]"></div>
            </button>
            <button className="bg-white/50 backdrop-blur-sm border-4 border-fizzy-deep text-fizzy-deep px-14 py-7 rounded-[2.5rem] font-bold uppercase tracking-widest text-sm hover:bg-fizzy-deep hover:text-white transition-all">
              Our Craft
            </button>
          </div>
        </div>

        <div className="relative mt-12 lg:mt-0 flex justify-center lg:justify-end">
          <div className="relative z-20 animate-float max-w-[360px] md:max-w-[480px] lg:max-w-[550px]">
            
            {/* ESTD Badge */}
            <div className="absolute -top-10 -left-10 lg:-top-16 lg:-left-20 w-24 h-24 lg:w-32 lg:h-32 bg-fizzy-citrus rounded-full flex items-center justify-center -rotate-12 shadow-2xl border-4 border-white z-40">
                <span className="text-fizzy-deep font-display font-black text-center text-[10px] leading-none uppercase tracking-tighter">Est.<br/><span className="text-2xl lg:text-3xl">2024</span></span>
            </div>

            {/* The Glass Component */}
            <div className="relative rounded-[5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.15)] border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=1200" 
                  alt="Craft Mocktail"
                  className="w-full aspect-[4/5] object-cover"
                />
            </div>

            {/* Floating Garnish */}
            <div className="absolute -top-10 lg:-top-16 -right-8 lg:-right-16 w-32 h-32 lg:w-48 lg:h-48 animate-spin-slow pointer-events-none z-30">
                <img src="https://images.unsplash.com/photo-1599021456807-25db0f970724?auto=format&fit=crop&q=80&w=300" className="w-full h-full rounded-full object-cover border-4 border-white shadow-2xl" alt="Lime" />
            </div>
            
            {/* Bottom Card */}
            <div className="absolute -bottom-8 lg:-bottom-12 -left-4 lg:-left-10 glass-premium p-6 lg:p-8 rounded-[3rem] z-30 shadow-2xl border-b-[8px] border-fizzy-mint scale-95 lg:scale-100 origin-bottom-left flex flex-col items-center">
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex -space-x-3">
                        <div className="w-8 h-8 rounded-full bg-fizzy-citrus border-2 border-white"></div>
                        <div className="w-8 h-8 rounded-full bg-fizzy-mint border-2 border-white"></div>
                        <div className="w-8 h-8 rounded-full bg-fizzy-berry border-2 border-white"></div>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-fizzy-deep/40 ml-2">Tonight's Favorite</span>
                </div>
                <h4 className="text-2xl lg:text-3xl font-display text-fizzy-deep leading-none uppercase text-center">Mango <span className="text-fizzy-berry">Mist</span></h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
