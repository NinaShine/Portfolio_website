import React from 'react';
import ceremonie from '../images/ceremonie.jpg';

const Education = () => {
  const educations = [
    {
      degree: 'MSc 2 Data Management & AI for Business',
      institution: 'INSEEC Paris',
      period: '2026 - 2027 (En cours)',
      description: 'En alternance chez Sanofi : automatisation de la livraison agile et de la documentation avec l\'IA.'
    },
    {
      degree: 'Master 2 Intelligence Artificielle et Sciences des Données',
      institution: 'Université de Montpellier, Faculté des Sciences',
      period: '2024 - 2026 · Diplômée',
      description: 'Machine Learning, Deep Learning, NLP et LLM, Big Data et entrepôts de données. Alternance chez Sanofi en Master 2 : Data Analyst sur les produits digitaux.',
      highlight: true
    },
    {
      degree: 'Master 2 Management, Technologies et Sciences',
      institution: 'IAE Montpellier',
      period: '2024 - 2026 · Diplômée',
      description: 'Double diplôme suivi en parallèle du Master IA, pour allier expertise technique et management.',
      image: undefined as string | undefined
    },
    {
      degree: 'Bachelor en Informatique',
      institution: 'Université de Montpellier, Faculté des sciences',
      period: '2021 - 2024',
      description: 'Spécialisation en développement web et applications mobiles. Réussite à l\'examen de certification PIX. Participation à la Coding Battle le shaker 2023 (parmi les 350 premiers).'
    },
    {
      degree: 'Licence 1 en Informatique',
      institution: 'Université de Abderahman Mira Bejaia, Algérie',
      period: '2020 - 2021',
      description: 'Major en Analyse et Algèbre'
    },

    {
      degree: 'Baccalauréat série Mathématiques',
      institution: 'Lycée HOURIA, Bejaia Algérie',
      period: '2019 - 2020',
      description: 'Mention Bien'
    }
  ];

  const certifications = [
    {
      name: 'Formation d\'initiation à la cybersécurité',
      issuer: 'NumSec Academy de l\'ANSSI',
      date: '2024'
    },
    {
      name: 'Certification Pix',
      issuer: 'Universite de Montpellier',
      date: '2022'
    },
    {
      name: 'Certificate of Compilation (Anglais)-B2',
      issuer: 'Cambridge Assessment English',
      date: '2019'
    },
    {
      name: 'Formation d\'Algorithme Informatique',
      issuer: 'Syken College Bejaia, Algérie',
      date: '2021'
    },
    {
      name: 'Formation agent de saisie',
      issuer: 'IFTGIE Tusna Bejaia, Algérie',
      date: '2021'
    },
    {
      name: 'Formation EXCEL avancé',
      issuer: 'IFTGIE Tusna Bejaia, Algérie',
      date: '2021'
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Formation</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Mon parcours académique et mes certifications professionnelles.
        </p>
      </div>
      
      <div
        className="relative rounded-lg overflow-hidden shadow-md mb-12 h-64 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${ceremonie})` }}
        role="img"
        aria-label="Cérémonie de remise des diplômes de la Faculté des Sciences de Montpellier"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-sm font-medium opacity-90">Faculté des Sciences, Université de Montpellier</p>
          <p className="text-2xl md:text-3xl font-bold">Master 2 Intelligence Artificielle et Sciences des Données, promotion 2026</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Éducation</h3>
          <div className="space-y-6">
            {educations.map((edu, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md"
                style={'highlight' in edu && edu.highlight ? { border: '2px solid var(--primary-color)' } : undefined}
              >
                {'highlight' in edu && edu.highlight && (
                  <span className="inline-block mb-2 px-2 py-1 rounded-md text-xs font-semibold text-white" style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }}>
                    Diplôme principal
                  </span>
                )}
                {'image' in edu && edu.image && (
                  <img src={edu.image} alt={edu.institution} className="w-full h-40 object-cover rounded-md mb-3" />
                )}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h4 className="text-lg font-bold text-gray-800">{edu.degree}</h4>
                  <p className="text-gray-500 mt-1 md:mt-0">{edu.period}</p>
                </div>
                <p className="font-medium" style={{
                  background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent'
                }}>
                  {edu.institution}
                </p>
                <p className="text-gray-600 whitespace-pre-line">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Certifications</h3>
          <div className="space-y-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h4 className="text-lg font-bold text-gray-800">{cert.name}</h4>
                  <p className="text-gray-500 mt-1 md:mt-0">{cert.date}</p>
                </div>
                <p className="font-medium" style={{
                  background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent'
                }}>
                  {cert.issuer}
                </p>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;