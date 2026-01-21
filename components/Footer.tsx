
import React from 'react';
import { Icons, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  const socials = [
    { name: 'INSTAGRAM', icon: <Icons.Instagram />, href: 'https://instagram.com/twendeoffline' },
    { name: 'FACEBOOK', icon: <Icons.Facebook />, href: 'https://facebook.com/twendeoffline' },
    { name: 'X', icon: <Icons.XLogo />, href: 'https://x.com/twendeoffline' },
    { name: 'WHATSAPP', icon: <Icons.WhatsApp />, href: `https://wa.me/${+254716357721}` },
  ];

  return (
    <footer className="bg-brand-black text-white/40 py-24 px-6 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
          
          <div className="col-span-1 md:col-span-2 space-y-8 text-center md:text-left">
            <div className="text-white text-5xl font-display font-black tracking-tighter flex items-center justify-center md:justify-start gap-3">
              TWENDE OFFLINE<span className="text-brand-orange">.</span>
            </div>
            <p className="text-xl max-w-md font-light leading-relaxed mx-auto md:mx-0">
              Premium adventure collective based in the Rift Valley. Curating exclusive experiences for those who seek the authentic.
            </p>
          </div>

          <div className="space-y-8 text-center md:text-left">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-[0.3em]">Navigation</h4>
            <ul className="space-y-4 font-display font-bold text-sm">
              <li><a href="#discover" className="hover:text-brand-orange transition-colors">DISCOVER</a></li>
              <li><a href="#trips" className="hover:text-brand-orange transition-colors">ADVENTURES</a></li>
              <li><a href="#about" className="hover:text-brand-orange transition-colors">OUR STORY</a></li>
              <li><a href="#contact" className="hover:text-brand-orange transition-colors">JOIN US</a></li>
            </ul>
          </div>

          <div className="space-y-8 text-center md:text-left">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-[0.3em]">Stay Connected</h4>
            <div className="flex gap-4 justify-center md:justify-start">
              {socials.map(social => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white hover:bg-brand-orange hover:border-brand-orange transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
            <p className="text-xs uppercase tracking-widest font-bold">
              HQ: Eldoret, Kenya<br />
              ops@twendeoffline.com
            </p>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-display font-bold uppercase tracking-[0.5em]">
          <p>&copy; 2026 TWENDE OFFLINE EXPLORATION GROUP.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
