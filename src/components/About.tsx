import React, { useState } from 'react';
import { useLang } from '../i18n';
import { FileText, Github, Linkedin, Mail, ChevronLeft, ChevronRight } from 'lucide-react';

import image1 from '../images/image1.png'; 
import image2 from '../images/image2.png';
import image3 from '../images/image3.png';
import diplome1 from '../images/diplome1.jpg';
import diplome2 from '../images/diplome2.jpg';

const About = () => {
  const { t, lang } = useLang();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [image1, diplome1, diplome2, image2, image3];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h1 className="about-name">
            {t('Bonjour, je suis Nina SALHI', "Hi, I'm Nina SALHI")}
          </h1>
          <h2 className="about-title">{t('Diplômée en Data, IA & Management', 'Graduate in Data, AI & Management')}</h2>
          <p className="about-description">
            {lang === 'en' ? (<>
            Currently in an <strong>MSc 2 Data Management & AI for Business at INSEEC Paris</strong> and a work-study student at <strong>Sanofi</strong>, I automate agile delivery documentation with AI. I hold a <strong>Master's degree in Artificial Intelligence and Data Science</strong> (University of Montpellier), complemented by a Master's in Management, Technologies and Sciences (IAE Montpellier), and I worked as a Data Analyst on Sanofi's digital products (Snowflake, Cortex AI, Streamlit, Power BI). I am looking for a <strong>permanent position in Data & AI consulting</strong> to turn business challenges into concrete solutions.
            </>) : (<>
            En <strong>MSc 2 Data Management & AI for Business à l'INSEEC Paris</strong> et en alternance chez <strong>Sanofi</strong>, j'automatise la documentation de livraison agile grâce à l'IA. Diplômée du <strong>Master 2 Intelligence Artificielle et Sciences des Données</strong> (Université de Montpellier), complété par un Master 2 Management, Technologies et Sciences (IAE Montpellier), j'ai été Data Analyst sur les produits digitaux de Sanofi (Snowflake, Cortex AI, Streamlit, Power BI). Je recherche un <strong>CDI en conseil Data & IA</strong> pour transformer des enjeux métiers en solutions concrètes.
            </>)}
          </p>
          
          <div className="about-cta-container">
            <a 
              href="#contact" 
              className="cta-button primary-cta"
            >
              <Mail size={18} />
              {t('Me contacter', 'Contact me')}
            </a>
            <a 
              href="/CV_Nina_Salhi_Consultante_Data_IA.pdf" 
              target="_blank" 
              className="cta-button secondary-cta"
            >
              <FileText size={18} />
              {t('Télécharger CV', 'Download CV')}
            </a>
          </div>
          <div className="social-links">
            <a 
              href="https://github.com/NinaShine" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <Github size={24} />
            </a>
            <a 
              href="https://linkedin.com/in/nina-salhi-812b5426a" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="mailto:salhinina.pro@gmail.com" 
              className="social-link"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="profile-image-container">
          <div className="image-background"></div>
          <div className="image-wrapper">
            <img 
              src={images[currentImageIndex]} 
              alt={t('Photo de profil', 'Profile photo')} 
              className="profile-image"
            />
            <div className="image-indicators">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`image-indicator ${
                    index === currentImageIndex ? 'active' : ''
                  }`}
                />
              ))}
            </div>
            <button
              onClick={prevImage}
              className="image-nav-button prev-button"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextImage}
              className="image-nav-button next-button"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;