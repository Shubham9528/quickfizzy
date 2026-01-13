
import React, { useState } from 'react';

const categories = ["All", "Sparkling", "Botanical", "Fruity", "Creamy"];

const allDrinks = [
  {
    id: 1,
    name: "Yuzu Spark",
    category: "Sparkling",
    price: "12",
    mood: "Energized",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-citrus",
    tags: ["Yuzu", "Lime", "Fizz"]
  },
  {
    id: 2,
    name: "Velvet Bloom",
    category: "Botanical",
    price: "14",
    mood: "Relaxed",
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-berry",
    tags: ["Hibiscus", "Rose", "Craft"]
  },
  {
    id: 3,
    name: "Mint Glacier",
    category: "Botanical",
    price: "13",
    mood: "Refreshed",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-mint",
    tags: ["Spearmint", "Cool", "Fresh"]
  },
  {
    id: 4,
    name: "Amber Cloud",
    category: "Creamy",
    price: "15",
    mood: "Sophisticated",
    img: "https://images.unsplash.com/photo-1595981267035-23a422c9e93d?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-peach",
    tags: ["Peach", "Vanilla", "Smooth"]
  },
  {
    id: 5,
    name: "Ruby Rush",
    category: "Fruity",
    price: "14",
    mood: "Playful",
    img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-berry",
    tags: ["Berry", "Lemon", "Pop"]
  },
  {
    id: 6,
    name: "Golden Hour",
    category: "Fruity",
    price: "16",
    mood: "Glowing",
    img: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-citrus",
    tags: ["Mango", "Ginger", "Zest"]
  },
  {
    id: 7,
    name: "Pacific Mist",
    category: "Sparkling",
    price: "13",
    mood: "Vibrant",
    img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-mint",
    tags: ["Blueberry", "Mint", "Soda"]
  },
  {
    id: 8,
    name: "Desert Silk",
    category: "Creamy",
    price: "15",
    mood: "Exotic",
    img: "https://images.unsplash.com/photo-1563223771-1fe000570b13?auto=format&fit=crop&q=80&w=600",
    color: "bg-fizzy-peach",
    tags: ["Coconut", "Lime", "Spice"]
  }
];

interface MenuPageProps {
  onBack: () => void;
}

const MenuPage: React.FC<MenuPageProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDrinks = activeCategory === "All" 
    ? allDrinks 
    : allDrinks.filter(d => d.category === activeCategory);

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

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-fizzy-berry font-black text-xs uppercase tracking-[0.6em]">The Collection</span>
            <h1 className="text-7xl md:text-9xl font-black text-fizzy-deep leading-none tracking-tighter uppercase">
              Full <br/><span className="text-fizzy-mint">Menu</span>
            </h1>
          </div>
          <p className="text-2xl font-handwritten text-fizzy-deep/50 max-w-sm text-right">
            Hand-crafted, cold-pressed, and naturally carbonated for your soul's delight.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap gap-4 mb-20">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-10 py-4 rounded-3xl font-black uppercase tracking-widest text-[10px] transition-all border-4 ${
                activeCategory === cat 
                ? 'bg-fizzy-deep text-white border-fizzy-deep' 
                : 'bg-white text-fizzy-deep border-slate-50 hover:border-fizzy-mint'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredDrinks.map((drink) => (
            <div key={drink.id} className="group flex flex-col">
              <div className="relative aspect-[3/4.5] rounded-[4rem] overflow-hidden bg-slate-100 shadow-xl mb-8 border-4 border-white transition-all duration-700 group-hover:-translate-y-4">
                <img 
                  src={drink.img} 
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fizzy-deep/40 to-transparent"></div>
                
                <div className={`absolute top-8 right-8 ${drink.color} text-fizzy-deep px-4 py-2 rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-lg -rotate-6`}>
                  {drink.mood}
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <span className="text-white text-4xl font-black italic">$ {drink.price}</span>
                </div>
              </div>

              <div className="px-4 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-black text-fizzy-deep uppercase leading-none">{drink.name}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {drink.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-fizzy-deep/5 rounded-full text-fizzy-deep/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
