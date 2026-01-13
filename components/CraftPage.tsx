
import React from 'react';

interface CraftPageProps {
  onBack: () => void;
}

const CraftPage: React.FC<CraftPageProps> = ({ onBack }) => {
  const steps = [
    {
      id: "01",
      title: "Botanical Sourcing",
      description: "We work directly with small-hold farmers to source hand-picked lavender, yuzu, and hibiscus at the peak of their fragrance.",
      img: "https://images.unsplash.com/photo-1591851310344-904169cc06bc?auto=format&fit=crop&q=80&w=800",
      color: "text-fizzy-mint"
    },
    {
      id: "02",
      title: "Cold Extraction",
      description: "No heat, no rush. We use a 72-hour cold-press method to ensure every delicate molecular flavor profile remains intact.",
      img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=800",
      color: "text-fizzy-berry"
    },
    {
      id: "03",
      title: "Precision Fizz",
      description: "Our carbonation is fine-tuned to a specific PSI that complements the viscosity of our juices, creating that signature QuickFizzy 'tingle'.",
      img: "https://images.unsplash.com/photo-1543073359-9645903b4478?auto=format&fit=crop&q=80&w=800",
      color: "text-fizzy-citrus"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 animate-bg-shift">
      <div className="container mx-auto px-6">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="mb-12 group flex items-center gap-4 text-fizzy-deep font-bold uppercase tracking-widest text-xs"
        >
          <div className="w-12 h-12 rounded-full border-4 border-fizzy-deep flex items-center justify-center group-hover:bg-fizzy-deep group-hover:text-white transition-all">
            ←
          </div>
          Back to Vibes
        </button>

        {/* Hero Section */}
        <div className="mb-32">
          <div className="relative">
            <h1 className="text-8xl md:text-[12rem] font-display leading-[0.8] text-fizzy-deep uppercase tracking-tighter">
              The <span className="text-fizzy-mint">Art</span> <br />
              <span className="text-fizzy-berry">of Extraction.</span>
            </h1>
            <div className="absolute top-0 right-0 hidden lg:block">
               <div className="w-48 h-48 rounded-full border-[12px] border-fizzy-citrus/20 animate-spin-slow"></div>
            </div>
          </div>
          <p className="mt-12 text-3xl font-handwritten text-fizzy-deep/60 max-w-2xl leading-relaxed">
            "It's not just a mocktail. It's a symphony of CO2 and botanical souls. We play with pressure like a jazz musician plays with notes."
          </p>
        </div>

        {/* Process Timeline */}
        <div className="space-y-40">
          {steps.map((step, index) => (
            <div key={step.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 items-center`}>
              <div className="lg:w-1/2 relative">
                <div className={`absolute -inset-4 rounded-[4rem] ${step.id === "01" ? 'bg-fizzy-mint/10' : step.id === "02" ? 'bg-fizzy-berry/10' : 'bg-fizzy-citrus/10'} -rotate-3`}></div>
                <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden border-8 border-white shadow-2xl">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
              </div>
              <div className="lg:w-1/2 space-y-8">
                <span className={`text-6xl font-display ${step.color} opacity-40`}>{step.id}</span>
                <h2 className="text-6xl font-display text-fizzy-deep leading-none">{step.title}</h2>
                <p className="text-xl font-medium text-fizzy-deep/60 leading-relaxed">
                  {step.description}
                </p>
                <div className="flex gap-2">
                   {[...Array(3)].map((_, i) => (
                     <div key={i} className={`w-3 h-3 rounded-full ${step.id === "01" ? 'bg-fizzy-mint' : step.id === "02" ? 'bg-fizzy-berry' : 'bg-fizzy-citrus'} opacity-20`}></div>
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final Statement */}
        <div className="mt-40 text-center py-32 bg-fizzy-deep rounded-[5rem] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
             {[...Array(10)].map((_, i) => (
               <div 
                key={i} 
                className="absolute bg-white/5 rounded-full animate-bubble" 
                style={{
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 60 + 20}px`,
                  height: `${Math.random() * 60 + 20}px`,
                  animationDelay: `${Math.random() * 5}s`
                }}
               />
             ))}
          </div>
          <div className="relative z-10 space-y-8 px-6">
            <h3 className="text-5xl md:text-7xl font-display text-white uppercase leading-none">Ready to taste <br />the <span className="text-fizzy-mint italic">difference?</span></h3>
            <button 
              onClick={() => window.location.hash = 'menu-full'}
              className="bg-white text-fizzy-deep px-16 py-7 rounded-[2.5rem] font-display font-bold uppercase tracking-widest text-sm hover:bg-fizzy-berry hover:text-white transition-all shadow-2xl"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CraftPage;
