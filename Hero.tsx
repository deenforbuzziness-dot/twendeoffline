
import React from 'react';
import { Icons } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-brand-black flex flex-col justify-center pt-20 overflow-hidden">
      {/* Immersive Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1573700889885-eae2e9f50a60?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
          alt="Mountain background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black opacity-80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-transparent opacity-60"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
              <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse"></span>
              <span className="text-white font-display font-bold text-[10px] tracking-widest uppercase">Now Booking for FEB</span>
            </div>

            <h1 className="font-display text-7xl md:text-[10rem] font-extrabold text-white leading-[0.8] tracking-tighter">
              BEYOND THE <br />
              <span className="text-brand-orange">HORIZON.</span>
            </h1>

            <div className="max-w-2xl">
              <p className="text-white/60 text-lg md:text-xl font-normal leading-relaxed">
                Step away from the screen. Experience the raw beauty of Kenya's unseen landscapes with aspiring explorers who are determined to experience realities definition.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-6">
              <a 
                href="#trips" 
                className="group flex items-center gap-4 bg-brand-orange px-10 py-5 rounded-full font-display font-bold text-white transition-all hover:gap-6 hover:bg-white hover:text-brand-orange shadow-[0_20px_50px_-10px_rgba(255,92,0,0.5)]"
              >
                DISCOVER TRIPS <Icons.ArrowRight />
              </a>
              <a 
                href="#about" 
                className="flex items-center gap-4 border border-white/30 px-10 py-5 rounded-full font-display font-bold text-white hover:bg-white hover:text-brand-black transition-all"
              >
                OUR ETHOS
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <div className="relative group">
              <div className="absolute -inset-4 border border-brand-orange/30 rounded-[40px] rotate-6 group-hover:rotate-0 transition-transform duration-700"></div>
              <div className="absolute -inset-4 border border-white/10 rounded-[40px] -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src="https://i.pinimg.com/1200x/36/c0/35/36c03523bf5a85ef090004e265bb2095.jpg" 
                className="relative z-10 w-full aspect-[3/4] object-cover rounded-[30px] shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
                alt="Adventurer looking at landscape"
              />
              <div className="absolute bottom-10 -right-10 glass p-6 rounded-2xl z-20 animate-bounce-subtle">
                <div className="text-brand-orange text-4xl font-bold font-display tracking-tight">4.9/5</div>
                <div className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Average Rating</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Subtle Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-white font-display text-[10px] tracking-[0.5em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-orange to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
