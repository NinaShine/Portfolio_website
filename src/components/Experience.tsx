import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Alternante Automatisation de la livraison agile',
      company: 'Sanofi, Île-de-France · MSc 2 Data Management & AI for Business (INSEEC Paris)',
      period: 'Septembre 2026 - Septembre 2027 (alternance)',
      description: [
        'Automatisation de la documentation de livraison agile (spécifications, plans et rapports de release, notes de version) grâce à l\'IA générative',
        'Conception et diffusion d\'un questionnaire Streamlit anonyme auprès des équipes (Scrum Masters, Product Owners, développeurs, qualité) pour mesurer le temps passé sur chaque document',
        'Identification des documents et des étapes à automatiser en priorité à partir des sources existantes (Jira, Confluence)',
        'Experte data analyst au MES Hackathon : accompagnement de deux équipes pour créer des applications Streamlit sur Snowflake avec CoCo, l\'IA de Snowflake'
      ]
    },
    {
      title: 'Alternante Data Analyst – Produits digitaux',
      company: 'Sanofi, Île-de-France · Master 2 IA & Sciences des Données (Université de Montpellier)',
      period: 'Septembre 2025 - Août 2026 (alternance)',
      description: [
        'Développement de dashboards accélérés par Snowflake Cortex AI et Streamlit pour le suivi en temps réel des KPIs des produits digitaux',
        'Conception et optimisation de requêtes SQL complexes sur Snowflake',
        'Automatisation des analyses récurrentes de déviations du système SESAM, réduisant le temps de traitement manuel',
        'Analyse des incidents IT et création de tableaux de bord Power BI interactifs pour en suivre les tendances'
      ]
    },
    {
      title: 'Stagiaire en Few Shot Learning',
      company: 'LIRMM - Laboratoire d\'informatique, de robotique et de microélectronique de Montpellier',
      period: 'Juin 2024 - Juillet 2024 (6 semaines)',
      description: [
        'Fine-tuning de modèles récents (GPT, CamemBERT...) sur divers jeux de données pour le français (DACCORD, RTE3-FR, SICK-FR)',
        'Évaluation des performances et analyse de l\'amélioration de ces modèles',
        'Travail sur des techniques d\'apprentissage avec peu d\'exemples (few-shot learning)'
      ]
    },
    {
      title: 'Stagiaire en Support Technique et Analyste de Données',
      company: 'EURL PROFESSIONNEL SUBAQUATIQUE, Bejaia, Algérie',
      period: 'Juillet 2023 - Aout 2023 (1 mois)',
      description: [
        'Gestion complète des besoins informatiques des employés',
        'Installation de logiciels et analyse des données pour optimiser les performances de l\'entreprise',
        'Support technique et maintenance des systèmes informatiques'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Expérience professionnelle</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Mon parcours professionnel en data, intelligence artificielle et automatisation.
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