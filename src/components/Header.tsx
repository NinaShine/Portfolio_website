import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang, LangSwitch } from '../i18n';

const Header = () => {
  const { t } = useLang();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: t('À propos', 'About'), href: '#about' },
    { name: t('Compétences', 'Skills'), href: '#skills' },
    { name: t('Cas d\'étude', 'Case studies'), href: '#case-studies' },
    { name: t('Projets', 'Projects'), href: '#projects' },
    { name: t('Expérience', 'Experience'), href: '#experience' },
    { name: t('Formation', 'Education'), href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
        <a href="#" className="section-title">Nina SALHI</a>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-gray-700 font-medium transition-colors 
              hover:text-transparent hover:bg-clip-text"
   style={{
     background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
     WebkitBackgroundClip: 'text',
     backgroundClip: 'text'
   }}            >
              {link.name}
            </a>
          ))}
        </nav>
        
        <LangSwitch className="hidden md:flex" />

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
        <LangSwitch />
        <button 
          className="text-gray-700 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white py-4 px-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;