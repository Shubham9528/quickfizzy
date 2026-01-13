
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeTab: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'The Menu', href: '#menu-full' },
    { label: 'Story', href: '#story-full' },
    { label: 'The Craft', href: '#craft-full' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'py-4 glass-premium shadow-2xl' : 'py-8 bg-transparent'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-4 group">
          <div className="relative w-14 h-14 bg-fizzy-berry rounded-3xl rotate-12 flex items-center justify-center transition-all group-hover:rotate-0 shadow-lg group-hover:shadow-fizzy-berry/40">
            <span className="text-3xl">🫧</span>
            <div className="absolute inset-0 border-2 border-white rounded-3xl scale-90 group-hover:scale-100 transition-transform"></div>
          </div>
          <span className="text-3xl font-display font-black tracking-tighter uppercase text-fizzy-deep">
            Quick<span className="text-fizzy-mint">Fizzy</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative text-[11px] font-bold uppercase tracking-[0.3em] transition-all hover:text-fizzy-berry ${
                activeTab === link.href.replace('#', '') ? 'text-fizzy-berry' : 'text-fizzy-deep/70'
              }`}
            >
              {link.label}
              {activeTab === link.href.replace('#', '') && (
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-fizzy-mint rounded-full"></span>
              )}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-fizzy-deep p-2 bg-white/50 backdrop-blur-md rounded-xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="w-8 flex flex-col items-end gap-1.5">
            <div className={`h-1.5 bg-current transition-all rounded-full ${mobileMenuOpen ? 'w-8 rotate-45 translate-y-3' : 'w-8'}`}></div>
            <div className={`h-1.5 bg-current transition-all rounded-full ${mobileMenuOpen ? 'w-0 opacity-0' : 'w-5'}`}></div>
            <div className={`h-1.5 bg-current transition-all rounded-full ${mobileMenuOpen ? 'w-8 -rotate-45 -translate-y-3' : 'w-8'}`}></div>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 animate-fadeIn z-[-1]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-6xl font-display font-black uppercase tracking-tighter text-fizzy-deep hover:text-fizzy-berry italic"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
