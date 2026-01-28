
import React, { useRef } from 'react';
import { DESTINATIONS, WHATSAPP_NUMBER } from '../constants';
import { Destination } from '../types';

const DestinationCard: React.FC<{ destination: Destination }> = ({ destination }) => {
  const handleBook = () => {
    const text = encodeURIComponent(`I am interested in ${destination.name}. Tell me more.`);
    window.open(`https://wa.me/${+254716357721}?text=${text}`, '_blank');
  };

  return (
    <div className="group relative bg-brand-black rounded-[40px] overflow-hidden flex flex-col h-full border border-white/5 transition-all duration-700 hover:-translate-y-4 min-w-[320px] md:min-w-[400px]">
      {/* Visual Header */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125 group-hover:rotate-2"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-40"></div>
        
        {/* Price Tag Overlay */}
        <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full">
          <span className="text-white font-display font-black text-sm">{destination.price}</span>
        </div>

        {/* Floating Details */}
        <div className="absolute bottom-8 left-8 right-8">
          <p className="text-brand-orange font-display font-bold text-[10px] tracking-[0.3em] uppercase mb-2">{destination.location}</p>
          <h3 className="text-3xl font-display font-bold text-white leading-tight tracking-tight">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 flex flex-col justify-between flex-grow bg-brand-black">
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-1 text-brand-orange">
            {[...Array(5)].map((_, i) => (
              <svg key={i} fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            ))}
          </div>
          <span className="text-white/40 font-display font-bold text-[10px] tracking-widest uppercase">Verified Experience</span>
        </div>

        <button
          onClick={handleBook}
          className="w-full bg-transparent border border-white/20 py-4 rounded-full text-white font-display font-bold text-xs tracking-widest uppercase transition-all hover:bg-white hover:text-brand-black hover:border-white"
        >
          SECURE YOUR SPOT
        </button>
      </div>
    </div>
  );
};

const Destinations: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 px-6 bg-brand-white overflow-hidden" id="trips">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 flex flex-col lg:flex-row justify-between items-end gap-10">
          <div className="flex-grow">
            <h2 className="text-[10vw] lg:text-[8vw] font-display font-bold text-brand-black leading-[0.8] tracking-tighter uppercase pointer-events-none select-none">
              CHOSEN <br />
              <span className="text-outline">ESCAPE.</span>
            </h2>
          </div>
          <div className="flex flex-col items-end gap-8">
            <p className="text-brand-black/50 text-lg leading-relaxed font-light max-w-sm text-right hidden lg:block">
              Each destination is vetted for safety, exclusivity, and raw natural beauty.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => scroll('left')}
                className="w-16 h-16 rounded-full border border-brand-black/10 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all group"
                aria-label="Previous"
              >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 transform group-active:-translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-16 h-16 rounded-full bg-brand-orange text-white flex items-center justify-center hover:bg-brand-black transition-all group shadow-xl"
                aria-label="Next"
              >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 transform group-active:translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Grid */}
        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto no-scrollbar pb-10 snap-x snap-mandatory"
        >
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="snap-start">
              <DestinationCard destination={dest} />
            </div>
          ))}
          {/* Duplicate for visual fullness if needed, or just let users scroll */}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
