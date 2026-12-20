import React from 'react';
import { useLang } from '../i18n';
import ceremonie from '../images/ceremonie.jpg';
import logoIae from '../images/logo-iae.jpg';

const Education = () => {
  const { t } = useLang();
  const educations = [
    {
      degree: 'MSc 2 Data Management & AI for Business',
      institution: 'INSEEC Paris',
      period: t('2026 - 2027 (En cours)', '2026 - 2027 (in progress)'),
      description: t('En alternance chez Sanofi : automatisation de la livraison agile et de la documentation avec l\'IA.', 'Work-study at Sanofi: automating agile delivery and documentation with AI.')
    },
    {
      degree: t('Master 2 Intelligence Artificielle et Sciences des Données', 'Master\'s in Artificial Intelligence and Data Science'),
      institution: t('Université de Montpellier, Faculté des Sciences', 'University of Montpellier, Faculty of Sciences'),
      period: t('2024 - 2026 · Diplômée', '2024 - 2026 · Graduated'),
      description: t('Machine Learning, Deep Learning, NLP et LLM, Big Data et entrepôts de données. Alternance chez Sanofi en Master 2 : Data Analyst sur les produits digitaux.', 'Machine Learning, Deep Learning, NLP and LLMs, Big Data and data warehouses. Work-study at Sanofi in the final year: Data Analyst on digital products.'),
      highlight: true
    },
    {
      degree: t('Master 2 Management, Technologies et Sciences', 'Master\'s in Management, Technologies and Sciences'),
      institution: 'IAE Montpellier',
      period: t('2024 - 2026 · Diplômée', '2024 - 2026 · Graduated'),
      description: t('Double diplôme suivi en parallèle du Master IA, pour allier expertise technique et management.', 'Double degree taken alongside the AI Master\'s, combining technical expertise and management.'),
      image: logoIae as string | undefined
    },
    {
      degree: t('Bachelor en Informatique', 'Bachelor\'s in Computer Science'),
      institution: t('Université de Montpellier, Faculté des sciences', 'University of Montpellier, Faculty of Sciences'),
      period: '2021 - 2024',
      description: t('Spécialisation en développement web et applications mobiles. Réussite à l\'examen de certification PIX. Participation à la Coding Battle le shaker 2023 (parmi les 350 premiers).', 'Specialised in web and mobile development. Passed the PIX certification. Took part in the Coding Battle le shaker 2023 (top 350).')
    },
    {
      degree: t('Licence 1 en Informatique', 'First year of Computer Science degree'),
      institution: t('Université de Abderahman Mira Bejaia, Algérie', 'Abderrahmane Mira University, Bejaia, Algeria'),
      period: '2020 - 2021',
      description: t('Major en Analyse et Algèbre', 'Top of class in Analysis and Algebra')
    },

    {
      degree: t('Baccalauréat série Mathématiques', 'Baccalaureate, Mathematics'),
      institution: t('Lycée HOURIA, Bejaia Algérie', 'HOURIA High School, Bejaia, Algeria'),
      period: '2019 - 2020',
      description: t('Mention Bien', 'With honours')
    }
  ];

  const certifications = [
    {
      name: t('Formation d\'initiation à la cybersécurité', 'Introduction to cybersecurity'),
      issuer: t('NumSec Academy de l\'ANSSI', 'ANSSI\'s NumSec Academy'),
      date: '2024'
    },
    {
      name: t('Certification Pix', 'Pix Certification'),
      issuer: t('Universite de Montpellier', 'University of Montpellier'),
      date: '2022'
    },
    {
      name: t('Certificate of Compilation (Anglais)-B2', 'Cambridge English Certificate - B2'),
      issuer: 'Cambridge Assessment English',
      date: '2019'
    },
    {
      name: t('Formation d\'Algorithme Informatique', 'Algorithms training'),
      issuer: t('Syken College Bejaia, Algérie', 'Syken College, Bejaia, Algeria'),
      date: '2021'
    },
    {
      name: t('Formation agent de saisie', 'Data entry training'),
      issuer: t('IFTGIE Tusna Bejaia, Algérie', 'IFTGIE Tusna, Bejaia, Algeria'),
      date: '2021'
    },
    {
      name: t('Formation EXCEL avancé', 'Advanced Excel training'),
      issuer: t('IFTGIE Tusna Bejaia, Algérie', 'IFTGIE Tusna, Bejaia, Algeria'),
      date: '2021'
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">{t('Formation', 'Education')}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t('Mon parcours académique et mes certifications professionnelles.', 'My academic background and professional certifications.')}
        </p>
      </div>
      
      <div
        className="relative rounded-lg overflow-hidden shadow-md mb-12 h-64 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${ceremonie})` }}
        role="img"
        aria-label={t('Cérémonie de remise des diplômes de la Faculté des Sciences de Montpellier', 'Graduation ceremony at the Faculty of Sciences, Montpellier')}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-sm font-medium opacity-90">{t('Faculté des Sciences, Université de Montpellier', 'Faculty of Sciences, University of Montpellier')}</p>
          <p className="text-2xl md:text-3xl font-bold">{t('Master 2 Intelligence Artificielle et Sciences des Données, promotion 2026', "Master's in Artificial Intelligence and Data Science, class of 2026")}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('Éducation', 'Degrees')}</h3>
          <div className="space-y-6">
            {educations.map((edu, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md"
                style={'highlight' in edu && edu.highlight ? { border: '2px solid var(--primary-color)' } : undefined}
              >
                {'highlight' in edu && edu.highlight && (
                  <span className="inline-block mb-2 px-2 py-1 rounded-md text-xs font-semibold text-white" style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }}>
                    {t('Diplôme principal', 'Main degree')}
                  </span>
                )}
                {'image' in edu && edu.image && (
                  <img src={edu.image} alt={`Logo ${edu.institution}`} className="w-full h-32 object-contain bg-white rounded-md mb-3" />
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