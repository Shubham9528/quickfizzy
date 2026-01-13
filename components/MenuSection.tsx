
import React, { useState } from 'react';

const mocktails = [
  {
    id: 1,
    name: "Yuzu Spark",
    price: "12",
    mood: "ENERGIZED",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-citrus",
    accent: "text-fizzy-citrus"
  },
  {
    id: 2,
    name: "Velvet Bloom",
    price: "14",
    mood: "RELAXED",
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-berry",
    accent: "text-fizzy-berry"
  },
  {
    id: 3,
    name: "Mint Glacier",
    price: "13",
    mood: "REFRESHED",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-mint",
    accent: "text-fizzy-mint"
  },
  {
    id: 4,
    name: "Amber Cloud",
    price: "15",
    mood: "SOPHISTICATED",
    img: "https://images.unsplash.com/photo-1595981267035-23a422c9e93d?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-peach",
    accent: "text-fizzy-peach"
  }
];

interface MenuSectionProps {
  onSeeMore?: () => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ onSeeMore }) => {
  return (
    <div className="container mx-auto px-6 overflow-visible">
      {/* Header Section */}
      <div className="relative mb-32">
        {/* Large Background Text */}
        <div className="absolute top-[-40px] left-0 w-full overflow-hidden pointer-events-none -z-10 select-none">
          <span className="text-[28vw] font-black uppercase tracking-[-0.08em] opacity-[0.03] leading-none text-fizzy-deep whitespace-nowrap">
            DRINKS
          </span>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div className="max-w-4xl">
            <h2 className="text-8xl md:text-[11rem] font-black leading-[0.8] text-fizzy-deep tracking-tighter uppercase">
              THE <span className="text-fizzy-berry relative inline-block">
                LIQUID
                <svg className="absolute -bottom-4 left-0 w-full h-6 text-fizzy-berry/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q 25 20 50 10 T 100 10" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span> <br />
              ARCHIVE
            </h2>
          </div>
          
          <div className="max-w-xs space-y-6">
            <p className="text-xl font-handwritten text-fizzy-deep/60 leading-tight">
              ...three...two...one...Phattaaakk one down...a gazillion more to collect!
            </p>
            <button 
              onClick={onSeeMore}
              className="text-fizzy-deep font-black uppercase tracking-[0.2em] text-[12px] group flex items-center gap-4 hover:text-fizzy-berry transition-all"
            >
              SEE FULL MENU
              <div className="relative w-12 h-px bg-fizzy-deep group-hover:w-20 group-hover:bg-fizzy-berry transition-all duration-500"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mocktails.map((item) => (
          <div 
            key={item.id} 
            className="group relative"
          >
            <div className="relative aspect-[3/4.2] rounded-[3.5rem] overflow-hidden bg-fizzy-deep shadow-2xl transition-all duration-700 hover:shadow-fizzy-deep/20 group-hover:-translate-y-4">
              {/* Card Image */}
              <img 
                src={item.img} 
                className="w-full h-full object-cover brightness-75 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000" 
                alt={item.name}
              />
              
              {/* Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 opacity-80"></div>
              
              {/* Top Badge: Price */}
              <div className="absolute top-8 left-8">
                <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-1">PRICE</span>
                <span className="text-5xl font-black text-white italic tracking-tighter leading-none">
                  ${item.price}
                </span>
              </div>

              {/* Top Badge: Mood (Skewed pill) */}
              <div className={`absolute top-10 right-8 px-4 py-2 rounded-xl ${item.color} text-fizzy-deep font-black text-[10px] tracking-widest shadow-xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500`}>
                {item.mood}
              </div>

              {/* Bottom Label */}
              <div className="absolute bottom-10 left-8 right-8 space-y-2">
                <h4 className="text-3xl font-black text-white uppercase leading-none drop-shadow-md group-hover:translate-x-2 transition-transform duration-500">
                  {item.name}
                </h4>
                <div className="flex gap-1 overflow-hidden h-1">
                   <div className="w-12 h-full bg-fizzy-mint group-hover:w-full transition-all duration-700 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Hover Footnote */}
            <div className="mt-6 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
               <span className="text-[9px] font-black uppercase tracking-[0.4em] text-fizzy-deep/40">BOTANICAL • RAW</span>
               <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-fizzy-mint animate-pulse"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-fizzy-berry animate-pulse [animation-delay:0.2s]"></div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuSection;
