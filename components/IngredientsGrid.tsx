
import React from 'react';

const ingredients = [
  { name: 'Kochi Yuzu', color: 'bg-fizzy-citrus', icon: '🍋', quote: 'The Electric Kick' },
  { name: 'Red Hibiscus', color: 'bg-fizzy-berry', icon: '🌺', quote: 'The Crimson Heart' },
  { name: 'Wild Spearmint', color: 'bg-fizzy-mint', icon: '🌿', quote: 'The Arctic Chill' },
  { name: 'Blood Orange', color: 'bg-fizzy-peach', icon: '🍊', quote: 'The Sunset Glow' },
  { name: 'Provence Lavender', color: 'bg-purple-400', icon: '🪻', quote: 'The Floral Whisper' },
  { name: 'Thai Ginger', color: 'bg-amber-600', icon: '🫚', quote: 'The Spicy Punch' },
];

const IngredientsGrid: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center mb-32 space-y-6">
        <span className="text-fizzy-berry font-black text-xs uppercase tracking-[0.6em]">Raw & Real</span>
        <h2 className="text-7xl md:text-9xl font-display text-fizzy-deep leading-none">Inside the <br/><span className="text-fizzy-mint">Shaker</span>.</h2>
        <p className="text-2xl text-fizzy-deep/60 font-handwritten max-w-2xl mx-auto leading-relaxed">
            ...aaah... the taste of my backyard luscious guavas... we don't use concentrates. We use souls. Every petal is hand-extracted.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {ingredients.map((ing) => (
          <div 
            key={ing.name} 
            className="group relative flex flex-col items-center"
          >
            <div className={`w-full aspect-square rounded-[3.5rem] ${ing.color} bg-opacity-20 border-4 border-transparent group-hover:border-white group-hover:shadow-2xl transition-all duration-500 flex items-center justify-center relative overflow-hidden`}>
                <span className="text-6xl group-hover:scale-150 group-hover:rotate-12 transition-transform duration-700 z-10">{ing.icon}</span>
                <div className={`absolute inset-0 ${ing.color} opacity-0 group-hover:opacity-40 transition-opacity`}></div>
            </div>
            <div className="mt-8 text-center space-y-1">
                <h3 className="font-display uppercase tracking-widest text-[14px] text-fizzy-deep">{ing.name}</h3>
                <p className="text-lg font-handwritten text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                    {ing.quote}
                </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientsGrid;
