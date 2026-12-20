import React from 'react';
import { Github } from 'lucide-react';
import { useLang } from '../i18n';
import hiveStockImage from '../images/stock.png';
import brawls from '../images/brawls.png';
import train from '../images/tarin.png';
import calendar from '../images/agenda.png';
import mots from '../images/jeuxMots.png';

const Projects = () => {
  const { t } = useLang();
  const projects = [
    {
      title: 'Risky Business: Robot Negotiation',
      description: t('Système interactif permettant à des robots de perfectionner leurs compétences en négociation en combinant prise de risque et apprentissage.', 'Interactive system that lets robots improve their negotiation skills by combining risk-taking and learning.'),
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      technologies: ['Python', 'Machine Learning', t('IA', 'AI'), t('Robotique', 'Robotics')],
      liveUrl: 'https://choices-eta.vercel.app/',
      githubUrl: 'https://github.com/NinaShine/TER_RiskReward'
    },
    {
      title: t('Hive-Stock: Application de Gestion de Stock', 'Hive-Stock: Inventory Management App'),
      description: t('Application multi-plateforme de gestion de stock accessible sur mobile, serveur et cloud.', 'Cross-platform inventory management app available on mobile, server and cloud.'),
      image: hiveStockImage,
      technologies: ['Flutter', 'Node.js', 'Cloud'],
      githubUrl: 'https://github.com/AllanDwyre/TER-STOCK'
    },
    {
      title: t('Plateforme Interactive pour Étudiants', 'Interactive Platform for Students'),
      description: t('Plateforme permettant aux étudiants de répondre en temps réel aux questions des professeurs pendant les cours.', 'Platform that lets students answer teachers\' questions in real time during class.'),
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      technologies: ['Flask', 'Python', 'JavaScript', 'WebSockets'],
      githubUrl: 'https://github.com/nina-salhi/project'
    },
    {
      title: t('Application Mobile de Train-API SNCF', 'Train Mobile App (SNCF API)'),
      description: t('Application mobile développée en Kotlin utilisant l’API SNCF pour afficher les horaires et informations des trains en temps réel.', 'Kotlin mobile app using the SNCF API to show real-time train schedules and information.'),
      image: train,
      technologies: ['Kotlin', 'API SNCF', 'Mobile'],
      githubUrl: 'https://github.com/NinaShine/API_sncf_Train_app'
    },
    {
      title: t('Application Mobile de Calendrier', 'Calendar Mobile App'),
      description: t('Application mobile de calendrier développée en Kotlin pour une gestion efficace des événements et des tâches.', 'Kotlin calendar app for managing events and tasks efficiently.'),
      image: calendar,
      technologies: ['Kotlin', 'Android'],
      githubUrl: 'https://github.com/NinaShine/Calendar_App'
    },
    {
      title: t('Projet Inférence Textuelle', 'Textual Inference Project'),
      description: t('Projet d’inférence textuelle basé sur le traitement automatique du langage naturel et les réseaux de neurones.', 'Textual inference project based on natural language processing and neural networks.'),
      image: mots,
      technologies: ['NLP', 'Machine Learning', 'Python'],
      githubUrl: 'https://github.com/NinaShine/JeuDeMots-Project'
    },
    {
      title: t('Projet Data Warehouse: Brawls Stars', 'Data Warehouse Project: Brawl Stars'),
      description: t('Projet de création d’un entrepôt de données pour l’analyse et la gestion efficace des big data.', 'Building a data warehouse to analyse and manage big data efficiently.'),
      image: brawls,
      technologies: ['Big Data', 'Data Warehouse', 'SQL'],
      githubUrl: 'https://github.com/NinaShine/Big-Data-DW'
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">{t('Mes projets', 'My projects')}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t("Découvrez une sélection de mes projets récents. Chaque projet représente un défi unique que j'ai relevé en utilisant différentes technologies.", 'A selection of my recent projects. Each one is a unique challenge I tackled with different technologies.')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-105">
            <div className="h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-auto h-full object-contain mx-auto"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex} 
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {/* Lien GitHub (disponible pour tous les projets) */}
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1"
                >
                  <Github size={16} />
                  Code
                </a>

                {/* Lien Demo affiché UNIQUEMENT pour "Risky Business: Robot Negotiation" */}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1"
                  >
                    <Github size={16} />
                    <span>Demo</span>
                  </a>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
