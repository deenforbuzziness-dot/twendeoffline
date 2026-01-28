
import React from 'react';
import { TESTIMONIALS, WHATSAPP_NUMBER } from '../constants';

const SocialCTA: React.FC = () => {
  return (
    <section className="py-40 px-6 bg-brand-white text-center overflow-hidden">
      <div className="max-w-[1200px] mx-auto space-y-24">
        
        <div className="space-y-10">
          <h2 className="text-[10vw] font-display font-black text-brand-black leading-[0.85] tracking-tighter uppercase">
            TRUST THE <br /> <span className="text-brand-orange">TRIBE.</span>
          </h2>
          <p className="text-brand-black/60 text-2xl font-light max-w-2xl mx-auto leading-relaxed">
            Join us as we Build a team of explorers from scratch.We choose real stories. Real connections. Fun Experiences.
          </p>
        </div>

        {/* Testimonial Section */}
        <div className="relative py-12">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {TESTIMONIALS.map((t, idx) => (
              <div key={t.id} className="relative group">
                <div className="absolute -inset-4 bg-brand-orange/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 blur-xl"></div>
                <img
                  src={t.imageUrl}
                  alt={`Traveler ${idx + 1}`}
                  className="w-32 h-32 md:w-48 md:h-48 rounded-[40px] border-2 border-brand-black object-cover relative z-10 transition-all duration-500 hover:rotate-6 hover:scale-110"
                />
              </div>
            ))}
          </div>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-black/5 -z-0"></div>
        </div>

        {/* The Final Invitation */}
        <div className="bg-brand-black p-12 md:p-32 rounded-[60px] relative overflow-hidden group shadow-[0_100px_80px_-40px_rgba(0,0,0,0.4)]" id="contact">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-orange/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          
          <div className="relative z-10 space-y-12">
            <h3 className="text-5xl md:text-8xl font-display font-black text-white tracking-tighter leading-tight uppercase">
              THE WILD <br /> IS WAITING!
            </h3>
            <div className="pt-6">
              <a
                href={`https://wa.me/${+254716357721}?text=I%20am%20ready.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 bg-brand-orange text-white px-16 py-8 rounded-full font-display font-black text-2xl transition-all duration-500 hover:bg-white hover:text-brand-orange hover:gap-10 shadow-[0_30px_60px_-15px_rgba(255,92,0,0.6)]"
              >
                JOIN THE TRIBE
              </a>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialCTA;
