import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-pk-dark text-white font-sans">
      {/* Newsletter Bar */}
      <div className="border-b border-white/10 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <h3 className="text-xl font-serif">Stay Connected</h3>
            <p className="text-white/60 text-sm">Join our newsletter for design inspiration and exclusive offers.</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/5 border border-white/10 px-6 py-3 text-sm focus:outline-none focus:border-pk-gold w-full md:w-80"
            />
            <button className="bg-pk-gold hover:bg-pk-gold-dark px-8 py-3 text-[13px] font-medium tracking-wider transition-colors whitespace-nowrap">
              JOIN
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="inline-block">
            <img src="/src/images/pk-logo.webp" alt="PK Cabinet Logo" className="h-12 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            Premium cabinetry for local businesses. Quality craftsmanship meets modern design.
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">Shop</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li><Link to="/products" className="hover:text-pk-gold transition-colors">All Products</Link></li>
            <li><Link to="/furniture" className="hover:text-pk-gold transition-colors">Furniture</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Sample Doors</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Trade Program</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">Support</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li><Link to="/faq" className="hover:text-pk-gold transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-pk-gold transition-colors">Contact Us</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Shipping Policy</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Returns & Exchanges</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-pk-gold">Company</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li><Link to="/about" className="hover:text-pk-gold transition-colors">About Us</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Our Process</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Sustainability</Link></li>
            <li><Link to="#" className="hover:text-pk-gold transition-colors">Careers</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-8 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-medium uppercase tracking-widest text-white/40">
          <div>© 2026 PK Cabinet. All Rights Reserved.</div>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
