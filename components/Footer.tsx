
import React from 'react';

const Footer: React.FC = () => {
  const socials = [
    { platform: 'Instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/> },
    { platform: 'TikTok', icon: <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.12 1.01.2 2.07.88 2.81.65.73 1.63 1.14 2.62 1.13.78 0 1.55-.26 2.13-.77.7-.56 1.12-1.44 1.17-2.33.04-3.73.02-7.46.02-11.19z"/> },
    { platform: 'YouTube', icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> },
    { platform: 'Twitter', icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
  ];

  return (
    <footer className="bg-white pt-32 pb-16 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-4">
          
          {/* Brand Identity */}
          <div className="lg:w-1/3 space-y-10">
            <a href="#" className="flex items-center gap-5 group">
              <div className="w-16 h-16 bg-fizzy-berry rounded-3xl flex items-center justify-center rotate-6 group-hover:rotate-0 transition-transform shadow-lg">
                <span className="text-4xl">🫧</span>
              </div>
              <span className="text-5xl font-black tracking-tighter uppercase text-fizzy-deep italic font-serif">QUICKFIZZY</span>
            </a>
            
            <div className="flex items-start gap-4 max-w-sm">
              <div className="w-1.5 h-16 bg-fizzy-mint rounded-full flex-shrink-0"></div>
              <p className="text-fizzy-deep/70 font-bold text-xl leading-snug italic">
                "We're making the night clearer, one bubble at a time."
              </p>
            </div>

            <div className="flex gap-4">
                {socials.map(sm => (
                    <a key={sm.platform} href="#" className="w-11 h-11 flex items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-400 hover:text-fizzy-deep hover:shadow-md transition-all" aria-label={sm.platform}>
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          {sm.icon}
                        </svg>
                    </a>
                ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-2 lg:px-12 gap-8 lg:gap-16">
            <div className="space-y-8">
                <h5 className="font-black uppercase tracking-[0.4em] text-[11px] text-fizzy-berry">Navigation</h5>
                <ul className="space-y-5 font-bold text-lg text-slate-400">
                    <li><a href="#home" className="hover:text-fizzy-deep transition-colors">The Base</a></li>
                    <li><a href="#menu" className="hover:text-fizzy-deep transition-colors">Liquid Archive</a></li>
                    <li><a href="#story" className="hover:text-fizzy-deep transition-colors">Our Soul</a></li>
                    <li><a href="#craft" className="hover:text-fizzy-deep transition-colors">The Lab</a></li>
                </ul>
            </div>
            <div className="space-y-8">
                <h5 className="font-black uppercase tracking-[0.4em] text-[11px] text-fizzy-berry">In The Loop</h5>
                <ul className="space-y-5 font-bold text-lg text-slate-400">
                    <li><a href="#" className="hover:text-fizzy-deep transition-colors">Locations</a></li>
                    <li><a href="#" className="hover:text-fizzy-deep transition-colors">Private Hire</a></li>
                    <li><a href="#" className="hover:text-fizzy-deep transition-colors">Masterclasses</a></li>
                </ul>
            </div>
          </div>

          {/* Newsletter Card - Fixed Alignment & Design */}
          <div className="lg:w-[320px] bg-white p-8 rounded-[3.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-50 flex flex-col gap-6">
            <div className="space-y-4">
              <h5 className="font-black uppercase tracking-[0.4em] text-[11px] text-fizzy-mint">Join The Club</h5>
              <p className="text-sm font-bold text-slate-400 leading-relaxed italic pr-4">
                Get early access to our seasonal batches.
              </p>
            </div>
            
            <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="YOUR EMAIL" 
                    className="w-full bg-slate-50/50 rounded-2xl px-6 py-5 text-[10px] outline-none text-fizzy-deep border border-slate-100 focus:border-fizzy-mint transition-all font-black uppercase tracking-widest placeholder:text-slate-300" 
                  />
                </div>
                <button className="w-full bg-fizzy-deep text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-fizzy-berry transition-all shadow-xl hover:-translate-y-0.5 active:translate-y-0">
                  Sign Up
                </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-24 pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">
            <p>© 2024 QuickFizzy. All rights reserved.</p>
            <div className="flex gap-10">
                <span className="hover:text-fizzy-deep cursor-pointer transition-colors">Privacy</span>
                <span className="hover:text-fizzy-deep cursor-pointer transition-colors">Accessibility</span>
                <span className="hover:text-fizzy-deep cursor-pointer transition-colors">Sourcing</span>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
