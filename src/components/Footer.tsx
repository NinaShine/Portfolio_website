import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useLang } from '../i18n';

const Footer = () => {
  const { t } = useLang();
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">Nina SALHI</h3>
            <p className="text-gray-400">
              {t('Diplômée en Data, IA & Management', 'Graduate in Data, AI & Management')}
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://github.com/NinaShine" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://linkedin.com/in/nina-salhi-812b5426a" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="mailto:salhinina.pro@gmail.com" 
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            &copy; {currentYear} Nina SALHI. {t('Tous droits réservés.', 'All rights reserved.')}
          </p>
          
          <nav className="flex space-x-6">
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">{t('À propos', 'About')}</a>
            <a href="#projects" className="text-gray-400 hover:text-white transition-colors">{t('Projets', 'Projects')}</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;