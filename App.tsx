
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StorySection from './components/StorySection';
import IngredientsGrid from './components/IngredientsGrid';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import MenuPage from './components/MenuPage';
import StoryPage from './components/StoryPage';
import CraftPage from './components/CraftPage';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [view, setView] = useState<'home' | 'full-menu' | 'full-story' | 'full-craft'>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setActiveTab(hash);
      
      if (hash === 'menu-full') {
        setView('full-menu');
        return;
      }
      if (hash === 'story-full') {
        setView('full-story');
        return;
      }
      if (hash === 'craft-full') {
        setView('full-craft');
        return;
      }

      if (['home', 'menu', 'story', 'craft', 'contact'].includes(hash)) {
        setView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const showFullMenu = () => {
    setView('full-menu');
    window.location.hash = 'menu-full';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showFullStory = () => {
    setView('full-story');
    window.location.hash = 'story-full';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showFullCraft = () => {
    setView('full-craft');
    window.location.hash = 'craft-full';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToHome = () => {
    setView('home');
    window.location.hash = 'home';
  };

  if (view === 'full-menu') {
    return (
      <div className="relative min-h-screen bg-white">
        <Navbar activeTab="menu-full" />
        <MenuPage onBack={backToHome} />
        <Footer />
      </div>
    );
  }

  if (view === 'full-story') {
    return (
      <div className="relative min-h-screen bg-white">
        <Navbar activeTab="story-full" />
        <StoryPage onBack={backToHome} />
        <Footer />
      </div>
    );
  }

  if (view === 'full-craft') {
    return (
      <div className="relative min-h-screen bg-white">
        <Navbar activeTab="craft-full" />
        <CraftPage onBack={backToHome} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white">
      {/* Colorful Floating Bubbles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(15)].map((_, i) => {
          const colors = ['bg-fizzy-mint', 'bg-fizzy-berry', 'bg-fizzy-citrus', 'bg-fizzy-peach'];
          const colorClass = colors[i % colors.length];
          return (
            <div
              key={i}
              className={`absolute ${colorClass} rounded-full animate-bubble opacity-20 blur-sm`}
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 40 + 10}px`,
                height: `${Math.random() * 40 + 10}px`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${Math.random() * 10 + 5}s`
              }}
            />
          );
        })}
      </div>

      <Navbar activeTab={activeTab} />

      <main className="relative z-10">
        <section id="home">
          <Hero onMenuClick={showFullMenu} />
        </section>

        <section id="menu" className="py-24 bg-white">
          <MenuSection onSeeMore={showFullMenu} />
        </section>

        <section id="story" className="py-32 bg-slate-50 relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-fizzy-berry/20 to-transparent"></div>
          <StorySection onReadMore={showFullStory} />
        </section>

        <section id="craft" className="py-32 overflow-hidden bg-white">
          <IngredientsGrid />
          <div className="mt-20 flex justify-center">
            <button 
              onClick={showFullCraft}
              className="group relative bg-fizzy-deep text-white px-12 py-6 rounded-[2rem] font-display font-bold uppercase tracking-widest text-xs transition-all hover:scale-105 active:scale-95"
            >
              Explore Our Full Craft
            </button>
          </div>
        </section>

        <section id="contact" className="py-32 bg-white text-fizzy-deep relative z-20">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent -translate-y-full"></div>
          <ContactSection />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
