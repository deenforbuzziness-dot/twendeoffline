
import React from 'react';
import { STATS } from '../constants';

const About: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-brand-green text-white overflow-hidden" id="about">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="order-2 lg:order-1 space-y-12">
            <div className="space-y-6">
              <span className="text-brand-orange font-display font-black text-xs tracking-[0.4em] uppercase">Our Story</span>
              <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] uppercase">
                RADICAL <br /> <span className="text-white/20">PRESENCE.</span>
              </h2>
              <p className="text-white/60 text-xl leading-relaxed font-light max-w-xl">
                TWENDE OFFLINE was born from a simple realization: we are more connected than ever, yet more alone. Our mission is to disconnect you from the noise so you can reconnect with the earth.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-10">
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-3">
                  <div className="text-5xl font-display font-black text-brand-orange">{stat.value}</div>
                  <div className="text-white/40 font-display font-bold text-[10px] tracking-widest uppercase leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center transition-all group-hover:bg-brand-orange group-hover:border-brand-orange">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
                <span className="font-display font-black text-sm tracking-[0.2em] uppercase">The Story</span>
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            {/* Artistic Image Composition */}
            <div className="relative z-10 p-4">
              <img
                src="https://images.unsplash.com/photo-1578037821578-ad484ea012e6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHppcGxpbmluZyUyMGluJTIwa2VueWF8ZW58MHx8MHx8fDA%3D"
                alt="Exploring nature"
                className="w-full aspect-square object-cover rounded-[60px] grayscale hover:grayscale-0 transition-all duration-700 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
              />
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-orange rounded-full flex flex-col items-center justify-center text-center p-6 transform rotate-12 animate-pulse">
                <span className="text-white font-display font-black text-3xl">EST.</span>
                <span className="text-white font-display font-black text-4xl leading-none">2026</span>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/5 rounded-full blur-3xl -z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
