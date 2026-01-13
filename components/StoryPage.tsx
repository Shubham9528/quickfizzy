
import React from 'react';

interface StoryPageProps {
  onBack: () => void;
}

const StoryPage: React.FC<StoryPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 animate-bg-shift">
      <div className="container mx-auto px-6">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="mb-12 group flex items-center gap-4 text-fizzy-deep font-black uppercase tracking-widest text-xs"
        >
          <div className="w-10 h-10 rounded-full border-2 border-fizzy-deep flex items-center justify-center group-hover:bg-fizzy-deep group-hover:text-white transition-all">
            ←
          </div>
          Return to Home
        </button>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-10">
            <span className="text-fizzy-berry font-black text-xs uppercase tracking-[0.6em]">Our Genesis</span>
            <h1 className="text-7xl md:text-9xl font-black text-fizzy-deep leading-none tracking-tighter uppercase">
              Born from <br/><span className="text-fizzy-mint">Bubbles</span>
            </h1>
            <p className="text-3xl font-handwritten text-fizzy-deep/70 leading-relaxed max-w-xl">
              "Celebration doesn't require an ABV. It requires soul, sparkle, and a bit of a rebel spirit."
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[5rem] overflow-hidden border-8 border-white shadow-2xl rotate-3">
              <img 
                src="https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&q=80&w=800" 
                alt="Crafting the fizz" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-fizzy-citrus rounded-full flex items-center justify-center -rotate-12 shadow-xl border-4 border-white animate-float">
               <span className="text-fizzy-deep font-black uppercase tracking-tighter text-center leading-none">The<br/><span className="text-3xl">Art</span></span>
            </div>
          </div>
        </div>

        {/* Content Blocks */}
        <div className="space-y-40">
          <section className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 relative">
                <div className="grid grid-cols-2 gap-6">
                    <div className="aspect-square bg-fizzy-mint/20 rounded-[3rem] flex items-center justify-center text-6xl">🍋</div>
                    <div className="aspect-square bg-fizzy-berry/20 rounded-[3rem] flex items-center justify-center text-6xl translate-y-12">🌺</div>
                </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-5xl font-black uppercase text-fizzy-deep italic">The Craft</h2>
              <p className="text-xl font-medium text-fizzy-deep/60 leading-loose">
                At QuickFizzy, we don't believe in 'alternatives'. We believe in primary experiences. Every syrup is boiled in small copper pots, every botanical is hand-picked at dawn, and our carbonation levels are engineered to hit that perfect 'aaah' moment.
              </p>
              <div className="h-1 w-24 bg-fizzy-mint rounded-full"></div>
            </div>
          </section>

          <section className="text-center max-w-4xl mx-auto space-y-12">
            <h2 className="text-6xl md:text-8xl font-black text-fizzy-deep uppercase leading-none">
              No proof. <br/><span className="text-fizzy-berry">All Truth.</span>
            </h2>
            <div className="relative p-16 glass-premium rounded-[4rem] border-4 border-white shadow-2xl">
                <p className="text-2xl font-handwritten italic text-fizzy-deep/80 leading-relaxed">
                   "We started in a small backyard in 2024, squeezing guavas and experimenting with CO2. Today, we're a movement. A movement that says you can stay out late, laugh hard, and wake up feeling like a million bucks."
                </p>
                <div className="mt-8 flex justify-center items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-fizzy-deep overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Founder" />
                    </div>
                    <div className="text-left">
                        <p className="font-black text-fizzy-deep uppercase text-xs tracking-widest">Founder Name</p>
                        <p className="text-[10px] uppercase text-fizzy-berry font-bold tracking-widest">Master Alchemist</p>
                    </div>
                </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
