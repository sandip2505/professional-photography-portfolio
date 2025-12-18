import React from 'react';
import { Instagram, Facebook, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-gray-400 pt-24 pb-10 border-t border-neutral-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
           {/* Brand */}
           <div className="md:w-1/3">
              <h3 className="text-3xl font-serif text-white font-bold tracking-widest mb-6">
                LUMINA<span className="text-brand-gold">.</span>
              </h3>
              <p className="text-sm leading-relaxed mb-8 max-w-sm font-light">
                Crafting visual legacies through light and shadow. Based in New York, available worldwide for weddings, editorials, and commercial projects.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-white hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-white hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-white hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
              </div>
           </div>

           {/* Newsletter */}
           <div className="md:w-1/3">
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Stay Updated</h4>
              <form className="flex border-b border-gray-700 pb-2 mb-4">
                <input 
                   type="email" 
                   placeholder="ENTER YOUR EMAIL" 
                   className="bg-transparent border-none outline-none text-white w-full placeholder-gray-600 text-xs tracking-wider"
                />
                <button type="submit" className="text-brand-gold hover:text-white uppercase text-xs font-bold tracking-widest">
                   Subscribe
                </button>
              </form>
              <p className="text-xs text-gray-600">Join our newsletter for behind the scenes and booking updates.</p>
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-neutral-900 pt-12 mb-12">
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Sitemap</h4>
              <ul className="space-y-2 text-xs uppercase tracking-wide">
                <li><Link to="/portfolio" className="hover:text-brand-gold transition-colors">Portfolio</Link></li>
                <li><Link to="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-brand-gold transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Socials</h4>
              <ul className="space-y-2 text-xs uppercase tracking-wide">
                <li><a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-1">Instagram <ArrowUpRight size={10}/></a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-1">Behance <ArrowUpRight size={10}/></a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-1">Pinterest <ArrowUpRight size={10}/></a></li>
              </ul>
            </div>
             <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Legal</h4>
              <ul className="space-y-2 text-xs uppercase tracking-wide">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Terms of Use</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Contact</h4>
              <ul className="space-y-2 text-xs uppercase tracking-wide">
                <li className="text-white">hello@luminalens.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
        </div>

        <div className="text-center md:text-left text-[10px] text-gray-600 uppercase tracking-widest">
           &copy; {new Date().getFullYear()} Lumina Lens Photography. Designed with Precision.
        </div>
      </div>
    </footer>
  );
};

export default Footer;