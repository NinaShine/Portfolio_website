import React from 'react';
import { useLang } from '../i18n';

const Experience = () => {
  const { t } = useLang();
  const experiences = [
    {
      title: t('Alternante Automatisation de la livraison agile', 'Work-study, Agile Delivery Automation'),
      company: 'Sanofi, Île-de-France · MSc 2 Data Management & AI for Business (INSEEC Paris)',
      period: t('Septembre 2026 - Septembre 2027 (alternance)', 'September 2026 - September 2027 (work-study)'),
      description: [
        t('Automatisation de la documentation de livraison agile (spécifications, plans et rapports de release, notes de version) grâce à l\'IA générative', 'Automating agile delivery documentation (specifications, release plans and reports, release notes) with generative AI'),
        t('Conception et diffusion d\'un questionnaire Streamlit anonyme auprès des équipes (Scrum Masters, Product Owners, développeurs, qualité) pour mesurer le temps passé sur chaque document', 'Designed and rolled out an anonymous Streamlit survey to the teams (Scrum Masters, Product Owners, developers, quality) to measure the time spent on each document'),
        t('Identification des documents et des étapes à automatiser en priorité à partir des sources existantes (Jira, Confluence)', 'Identified the documents and steps to automate first, based on existing sources (Jira, Confluence)'),
        t('Experte data analyst au MES Hackathon : accompagnement de deux équipes pour créer des applications Streamlit sur Snowflake avec CoCo, l\'IA de Snowflake', 'Data analyst expert at the MES Hackathon: coached two teams building Streamlit apps on Snowflake with CoCo, Snowflake\'s AI')
      ]
    },
    {
      title: t('Alternante Data Analyst – Produits digitaux', 'Work-study, Data Analyst – Digital Products'),
      company: t('Sanofi, Île-de-France · Master 2 IA & Sciences des Données (Université de Montpellier)', 'Sanofi, Île-de-France · Master\'s in AI & Data Science (University of Montpellier)'),
      period: t('Septembre 2025 - Août 2026 (alternance)', 'September 2025 - August 2026 (work-study)'),
      description: [
        t('Développement de dashboards accélérés par Snowflake Cortex AI et Streamlit pour le suivi en temps réel des KPIs des produits digitaux', 'Built dashboards powered by Snowflake Cortex AI and Streamlit to track digital product KPIs in real time'),
        t('Conception et optimisation de requêtes SQL complexes sur Snowflake', 'Designed and optimised complex SQL queries on Snowflake'),
        t('Automatisation des analyses récurrentes de déviations du système SESAM, réduisant le temps de traitement manuel', 'Automated recurring deviation analyses for the SESAM system, reducing manual processing time'),
        t('Analyse des incidents IT et création de tableaux de bord Power BI interactifs pour en suivre les tendances', 'Analysed IT incidents and built interactive Power BI dashboards to track trends')
      ]
    },
    {
      title: t('Stagiaire en Few Shot Learning', 'Intern, Few-Shot Learning'),
      company: t('LIRMM - Laboratoire d\'informatique, de robotique et de microélectronique de Montpellier', 'LIRMM - Montpellier Laboratory of Computer Science, Robotics and Microelectronics'),
      period: t('Juin 2024 - Juillet 2024 (6 semaines)', 'June 2024 - July 2024 (6 weeks)'),
      description: [
        t('Fine-tuning de modèles récents (GPT, CamemBERT...) sur divers jeux de données pour le français (DACCORD, RTE3-FR, SICK-FR)', 'Fine-tuned recent models (GPT, CamemBERT...) on French datasets (DACCORD, RTE3-FR, SICK-FR)'),
        t('Évaluation des performances et analyse de l\'amélioration de ces modèles', 'Evaluated performance and analysed model improvements'),
        t('Travail sur des techniques d\'apprentissage avec peu d\'exemples (few-shot learning)', 'Worked on learning techniques with few examples (few-shot learning)')
      ]
    },
    {
      title: t('Stagiaire en Support Technique et Analyste de Données', 'Intern, Technical Support and Data Analyst'),
      company: t('EURL PROFESSIONNEL SUBAQUATIQUE, Bejaia, Algérie', 'EURL PROFESSIONNEL SUBAQUATIQUE, Bejaia, Algeria'),
      period: t('Juillet 2023 - Aout 2023 (1 mois)', 'July 2023 - August 2023 (1 month)'),
      description: [
        t('Gestion complète des besoins informatiques des employés', 'Handled all of the employees\' IT needs'),
        t('Installation de logiciels et analyse des données pour optimiser les performances de l\'entreprise', 'Installed software and analysed data to improve the company\'s performance'),
        t('Support technique et maintenance des systèmes informatiques', 'Technical support and IT systems maintenance')
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">{t('Expérience professionnelle', 'Professional experience')}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t('Mon parcours professionnel en data, intelligence artificielle et automatisation.', 'My professional path in data, artificial intelligence and automation.')}
        </p>
      </div>
      
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{exp.title}</h3>
                <p className="font-medium" style={{
                  background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent'
                }}>
                  {exp.company}
                </p>

              </div>
              <p className="text-gray-500 mt-2 md:mt-0">{exp.period}</p>
            </div>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              {exp.description.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;