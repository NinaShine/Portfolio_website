import React from 'react';
import { useLang } from '../i18n';

const Skills = () => {
  const { t } = useLang();
  const skillCategories = [
    {
      title: t('Langages de programmation', 'Programming languages'),
      skills: ['C', 'C++', 'Java', 'Python', 'Pascal', 'Kotlin', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL']
    },
    {
      title: t('Frameworks & Bibliothèques', 'Frameworks & Libraries'),
      skills: ['React', 'Node.js', 'Flask', 'Angular', 'Vue.js', 'Spring Boot', 'Django', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn']
    },
    {
      title: t('Outils & Technologies', 'Tools & Technologies'),
      skills: ['Git', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Big Data (HADOOP, Spark, Snowflake)', 'Snowflake Cortex AI', 'Streamlit', 'Power BI', 'Business Object', 'Cloud Computing (AWS, Azure, GCP)', 'JIRA']
    },
    {
      title: t('Bases de données', 'Databases'),
      skills: ['MySQL', 'Oracle', 'SQL Server', 'PostgreSQL', 'MongoDB']
    },
    {
      title: t('Méthodologies & Gestion de projet', 'Methodologies & Project management'),
      skills: ['Agile (Scrum, Kanban)', t('Gestion de projet', 'Project management'), t('Analyse des besoins', 'Requirements analysis'), t('Reporting automatisé', 'Automated reporting'), t('Rédaction de documentations techniques', 'Technical documentation writing')]
    },
    {
      title: t('IA Générative & NLP', 'Generative AI & NLP'),
      skills: ['LLM (Large Language Models)', 'Embeddings', 'RAG (Retrieval-Augmented Generation)', t('Modèles Transformers', 'Transformer models')]
    }
  ];


  return (
    <section id="skills" className="skills-section">
      <div className="skills-header">
        <h2 className="section-title">{t('Mes compétences', 'My skills')}</h2>
        <p className="section-description">
          {t("Voici les technologies et outils avec lesquels j'ai travaillé et que j'utilise régulièrement dans mes projets.", 'The technologies and tools I have worked with and use regularly in my projects.')}
        </p>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="skills-container">
              {category.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="skill-badge"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;