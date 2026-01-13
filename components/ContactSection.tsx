
import React from 'react';

const ContactSection: React.FC = () => {
  const socials = [
    { platform: 'Instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/> },
    { platform: 'Twitter', icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
    { platform: 'TikTok', icon: <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.12 1.01.2 2.07.88 2.81.65.73 1.63 1.14 2.62 1.13.78 0 1.55-.26 2.13-.77.7-.56 1.12-1.44 1.17-2.33.04-3.73.02-7.46.02-11.19z"/> },
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="relative">
             {/* Large Background Text for consistency */}
            <div className="absolute top-[-40px] left-0 w-full overflow-hidden pointer-events-none -z-10 select-none opacity-[0.03]">
              <span className="text-[12vw] font-black uppercase tracking-[-0.08em] text-fizzy-deep whitespace-nowrap">
                VISIT
              </span>
            </div>

            <span className="text-fizzy-berry font-black text-xs uppercase tracking-[0.6em] mb-4 block">Get In Touch</span>
            
            {/* 
                Removed scale-x to "free" the text from compression.
                Used tracking-tight and font-black for a heavy but natural premium look.
            */}
            <h2 
              className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] text-fizzy-deep tracking-tight uppercase mb-8"
              style={{ WebkitTextStroke: '1px currentColor' }}
            >
              COME <span className="text-fizzy-berry relative inline-block">
                FIZZ
                <svg className="absolute -bottom-2 left-0 w-full h-4 text-fizzy-berry/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q 25 20 50 10 T 100 10" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span> <br />
              WITH US.
            </h2>
            
            <p className="text-fizzy-deep/60 text-xl font-medium leading-relaxed max-w-md mt-6">Located in the heart of the Arts District, our flagship bar is an oasis of calm and carbonation.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h4 className="text-fizzy-mint uppercase tracking-[0.4em] font-black text-xs">The Lab</h4>
              <p className="font-black text-2xl text-fizzy-deep font-serif italic">420 Sparkle Avenue,<br/>Bubbley Hill, NY 10012</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-fizzy-mint uppercase tracking-[0.4em] font-black text-xs">Service Hours</h4>
              <p className="font-black text-xl text-fizzy-deep">Mon - Thu: 4pm - 11pm<br/>Fri - Sun: 12pm - 1am</p>
            </div>
          </div>

          <div className="flex gap-6 pt-4">
            {socials.map(sm => (
              <a key={sm.platform} href="#" className="w-14 h-14 flex items-center justify-center border-4 border-fizzy-deep/5 rounded-2xl text-fizzy-deep hover:text-fizzy-berry hover:border-fizzy-berry transition-all group shadow-sm hover:shadow-md" aria-label={sm.platform}>
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  {sm.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="bg-fizzy-citrus/10 p-8 md:p-12 rounded-[4rem] border-4 border-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-fizzy-mint/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <form className="space-y-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-fizzy-deep/40">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b-4 border-fizzy-deep/10 py-4 focus:border-fizzy-berry outline-none transition-colors font-black text-fizzy-deep placeholder:text-fizzy-deep/20" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-fizzy-deep/40">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b-4 border-fizzy-deep/10 py-4 focus:border-fizzy-berry outline-none transition-colors font-black text-fizzy-deep placeholder:text-fizzy-deep/20" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] font-black text-fizzy-deep/40">The Occasion</label>
              <select className="w-full bg-transparent border-b-4 border-fizzy-deep/10 py-4 focus:border-fizzy-berry outline-none transition-colors font-black text-fizzy-deep appearance-none">
                <option>General Inquiry</option>
                <option>Private Event</option>
                <option>Collaborations</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] font-black text-fizzy-deep/40">Your Vision</label>
              <textarea rows={4} placeholder="Tell us how we can make your day fizzy..." className="w-full bg-transparent border-b-4 border-fizzy-deep/10 py-4 focus:border-fizzy-berry outline-none transition-colors font-black text-fizzy-deep resize-none placeholder:text-fizzy-deep/20"></textarea>
            </div>

            <button className="w-full bg-fizzy-deep text-white py-7 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-fizzy-berry transition-all shadow-xl hover:-translate-y-1 active:translate-y-0">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
