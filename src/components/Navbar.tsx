import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, ShoppingCart, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      // Show if scrolling up OR at the very top
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const navLinks = [
    { 
      name: 'Product', 
      path: '/products',
      subtabs: [
        { name: 'All Products', path: '/products' },
        { name: 'Product Detail', path: '/product' }
      ]
    },
    { name: 'Collections', path: '/collections' },
    { name: 'Sample Doors', path: '/sample-doors' },
    { 
      name: 'Contact', 
      path: '/contact', 
      subtabs: [
        { name: 'FAQ', path: '/faq' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
      ] 
    },
    { name: 'Contractor', path: '#' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`h-20 px-8 flex items-center justify-between bg-white border-b border-pk-dark/5 fixed top-0 left-0 right-0 z-50 font-sans transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="flex-1">
        <Link to="/" className="flex items-center">
          <img src="/src/images/pk-logo.webp" alt="PK Cabinet Logo" className="h-12 w-auto" referrerPolicy="no-referrer" />
        </Link>
      </div>
      
      <ul className="hidden lg:flex items-center gap-8 text-[13px] font-medium">
        {navLinks.map((link) => (
          <li 
            key={link.name} 
            className="relative group"
            onMouseEnter={() => link.subtabs && setActiveDropdown(link.name)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to={link.path}
              className={`transition-colors flex items-center gap-1 py-4 ${isActive(link.path) ? 'text-pk-dark font-semibold' : 'text-pk-muted hover:text-pk-dark'}`}
            >
              {link.name}
              {link.subtabs && <ChevronDown size={12} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
            </Link>

            {link.subtabs && (
              <div className={`absolute top-full left-0 w-48 bg-white border border-pk-border shadow-xl transition-all duration-300 ${activeDropdown === link.name ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                <ul className="py-2">
                  {link.subtabs.map((sub) => (
                    <li key={sub.name}>
                      <Link
                        to={sub.path}
                        className={`block px-6 py-3 text-[12px] transition-colors ${isActive(sub.path) ? 'text-pk-dark font-semibold' : 'text-pk-muted hover:text-pk-dark hover:bg-pk-placeholder-bg/50'}`}
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="flex-1 flex justify-end items-center gap-8">
        <Link to="#" className="text-[13px] font-medium text-pk-muted hover:text-pk-dark transition-colors hidden md:block">Trade</Link>
        <div className="flex items-center gap-6">
          <button className="p-1 text-pk-muted hover:text-pk-dark transition-colors"><Search size={18} strokeWidth={1.5} /></button>
          <button className="p-1 text-pk-muted hover:text-pk-dark transition-colors"><User size={18} strokeWidth={1.5} /></button>
          <button className="p-1 text-pk-muted hover:text-pk-dark transition-colors relative">
            <ShoppingCart size={18} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-pk-dark text-white text-[8px] flex items-center justify-center rounded-full">0</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
