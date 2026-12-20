import React from 'react';
import { Github } from 'lucide-react';

type CaseStudy = {
  context: string;
  title: string;
  problem: string;
  approach: string[];
  result: string;
  tools: string[];
  githubUrl?: string;
};

const caseStudies: CaseStudy[] = [
  {
    context: 'Sanofi · Alternance MSc 2 (en cours)',
    title: 'Automatiser la documentation de livraison agile avec l\'IA',
    problem:
      'À chaque release, les équipes rédigent de nombreux documents (spécifications, plans et rapports de release, notes de version, matrices de traçabilité) en ressaisissant des informations déjà présentes dans Jira et Confluence.',
    approach: [
      'Cartographie des documents produits à chaque sprint et à chaque release',
      'Prototypage de la génération de documents par IA à partir des sources existantes',
    ],
    result: 'Travail en cours.',
    tools: ['IA générative', 'Jira', 'Confluence', 'Python'],
  },
  {
    context: 'Sanofi · Alternance MSc 2 (en cours)',
    title: 'Mesurer le temps passé sur la documentation',
    problem:
      'Avant d\'automatiser, il fallait savoir quels documents coûtent le plus de temps, à qui, et pourquoi.',
    approach: [
      'Application Streamlit de questionnaire anonyme (environ 6 minutes) envoyée aux rôles agiles : Scrum Masters, Product Owners, développeurs, qualité, validation',
      'Questions sur le temps passé par document, la fréquence, les sources utilisées et les étapes qui font perdre du temps',
      'Réponses enregistrées dans Excel, espace admin et seuil d\'anonymat avant tout affichage de statistiques',
    ],
    result: 'Les documents à automatiser en priorité sont identifiés à partir des réponses des équipes.',
    tools: ['Python', 'Streamlit', 'Pandas', 'Excel'],
    githubUrl: 'https://github.com/NinaShine/questionnaire_documentation',
  },
  {
    context: 'Sanofi · Alternance Master 2 (2025-2026)',
    title: 'Dashboards KPI temps réel pour les produits digitaux',
    problem:
      'Les équipes produit avaient besoin de suivre en temps réel les indicateurs de leurs produits digitaux.',
    approach: [
      'Requêtes SQL complexes et optimisées sur Snowflake',
      'Dashboards Streamlit accélérés par Snowflake Cortex AI',
    ],
    result: 'Les KPIs des produits digitaux sont suivis en temps réel dans un seul outil.',
    tools: ['Snowflake', 'Cortex AI', 'Streamlit', 'SQL'],
  },
  {
    context: 'Sanofi · Alternance Master 2 (2025-2026)',
    title: 'Automatiser l\'analyse des déviations SESAM',
    problem: 'Les analyses de déviations du système SESAM étaient récurrentes et faites à la main.',
    approach: [
      'Automatisation des analyses répétitives',
      'Production de rapports d\'analyse standardisés',
    ],
    result: 'Moins de temps de traitement manuel sur chaque analyse.',
    tools: ['SQL', 'Automatisation'],
  },
  {
    context: 'Sanofi · Alternance Master 2 (2025-2026)',
    title: 'Piloter les incidents IT avec Power BI',
    problem: 'Les incidents IT étaient suivis sans vue d\'ensemble des tendances.',
    approach: [
      'Analyse des incidents avec Excel et Power BI',
      'Tableaux de bord interactifs et rapports pour les équipes',
    ],
    result: 'Les tendances sont visibles et les processus de gestion des incidents s\'améliorent.',
    tools: ['Power BI', 'Excel'],
  },
  {
    context: 'Sanofi · MES Hackathon',
    title: 'Hackathon : des applis Streamlit sur Snowflake pour les données de production',
    problem:
      'Rendre les données de production plus accessibles, plus lisibles et plus utiles au quotidien pour les équipes terrain.',
    approach: [
      'Experte data analyst : accompagnement de deux groupes métiers, IT et data pendant toute la journée',
      'Construction d\'applications Streamlit connectées à Snowflake à partir de cas d\'usage concrets, avec CoCo, l\'IA de Snowflake',
      'Prototypage rapide : tester, ajuster, recommencer',
    ],
    result: 'En quelques heures, des personnes du terrain ont créé elles-mêmes leur outil interactif, sans infrastructure complexe et sans coder.',
    tools: ['Snowflake', 'Streamlit', 'CoCo (IA Snowflake)', 'Agile'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Projet de groupe (nov. 2026)',
    title: 'Label Emmaüs : le brief data de l\'ouverture aux particuliers vendeurs',
    problem:
      'Label Emmaüs, la boutique en ligne solidaire d\'Emmaüs, a vu son activité baisser de 6 % en 2024 face à Vinted. La plateforme prévoit de s\'ouvrir aux particuliers vendeurs en 2027, en commençant par le textile, sans prendre les ventes des 180 structures solidaires qui vendent déjà.',
    approach: [
      'Rédaction du brief data complet du projet : la question en une phrase et trois objectifs mesurables',
      'Inventaire des données disponibles et des données manquantes, à partir de sources publiques (rapports Label Emmaüs, baromètre Refashion, Vinted)',
      'Contraintes éthiques et légales du ciblage : consentement, cookies et pixels de suivi selon la CNIL',
      'Chiffres manquants estimés avec des hypothèses déclarées, usage de l\'IA documenté dans un journal',
    ],
    result: 'Un brief chiffré et sourcé, défendu devant une direction lors d\'une soutenance de 20 minutes.',
    tools: ['Data marketing', 'Brief data', 'RGPD', 'IA générative'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Statistiques décisionnelles',
    title: 'Ombrelle Assurances : qui cibler pour vendre l\'assurance habitation',
    problem:
      'Un assureur veut passer de 1,4 à 1,7 contrat par client. Sa campagne test sur 18 000 clients a converti moins de 5 %, et le budget 2027 ne couvre pas les 310 000 clients qui n\'ont qu\'une assurance auto.',
    approach: [
      'Nettoyage d\'une extraction opérationnelle (valeurs manquantes, anomalies, variable achetée à un tiers)',
      'Score d\'appétence au contrat habitation par régression logistique, évalué avec des indicateurs adaptés à un événement rare',
      'Plan de ciblage chiffré par canal à partir des coûts unitaires, avec une fourchette de gain net',
    ],
    result: 'Une recommandation de volume et de canal de sollicitation, avec son incertitude et la condition qui l\'invaliderait.',
    tools: ['Python', 'Régression logistique', 'Scoring'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Data preparation',
    title: 'Les Embruns : exploiter les avis clients de 12 hôtels',
    problem:
      'Les directeurs d\'hôtels lisaient les avis à la main. Chaque plateforme note sur sa propre échelle et les textes arrivent bruts (caractères cassés, publicités, doublons).',
    approach: [
      'Pipeline pandas en huit phases : nettoyage du texte avec des expressions régulières, harmonisation des notes entre plateformes, rapprochement avis et séjours',
      'Analyse des thèmes de satisfaction hôtel par hôtel',
      'Préparation d\'un jeu de données pour entraîner un classifieur d\'avis négatifs (TF-IDF et régression logistique)',
    ],
    result: 'Un jeu de données fiable et comparable entre plateformes, prêt pour l\'analyse et le classement automatique.',
    tools: ['Python', 'Pandas', 'Regex', 'TF-IDF', 'Scikit-learn'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Data mining',
    title: 'Online Retail II : data mining sur un million de transactions',
    problem:
      'Répondre à une question métier d\'un site e-commerce britannique à partir de plus d\'un million de transactions réelles (2009-2011).',
    approach: [
      'Nettoyage : annulations, valeurs manquantes, lignes hors produits, sous-ensemble justifié',
      'Méthodes vues en cours selon la question : règles d\'association (Apriori), K-Means, similarité cosinus, motifs séquentiels',
      'Distinction entre conclusion data, décision métier et sur-interprétation',
    ],
    result: 'Des décisions métier reliées à des résultats chiffrés, présentées dans une soutenance de 12 minutes.',
    tools: ['Python', 'Apriori', 'K-Means', 'Notebook'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Web analytics',
    title: 'Divezone : diviser par deux un budget marketing de 800 000 $',
    problem:
      'Le dirigeant d\'un site de plongée dépense 800 000 $ par an en marketing et veut descendre à 400 000 $ maximum, alors que ses équipes demandent de doubler le budget.',
    approach: [
      'Bilan 2022 du site dans Matomo : points forts et points faibles',
      'Comparaison de la rentabilité des canaux (réseaux sociaux, moteurs de recherche, sites partenaires) à partir du coût par clic, du CTR et de l\'engagement',
      'Recommandations chiffrées pour réallouer le budget, avec l\'usage de l\'IA documenté',
    ],
    result: 'Un plan d\'action chiffré pour l\'année suivante, présenté en 10 minutes au client.',
    tools: ['Matomo', 'Web analytics', 'Excel', 'IA générative'],
  },
];

const gradientText: React.CSSProperties = {
  background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

const groups = [
  { title: 'En entreprise, chez Sanofi', filter: (cs: CaseStudy) => cs.context.startsWith('Sanofi') },
  { title: 'Cas clients en MSc 2 à l\'INSEEC Paris', filter: (cs: CaseStudy) => cs.context.startsWith('INSEEC') },
];

const CaseCard = ({ cs }: { cs: CaseStudy }) => (
          <article className="bg-white p-6 rounded-lg shadow-md flex flex-col">
            <p className="text-sm font-medium mb-1" style={gradientText}>{cs.context}</p>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{cs.title}</h3>

            <h4 className="text-sm font-semibold text-gray-800">Le problème</h4>
            <p className="text-gray-600 mb-3">{cs.problem}</p>

            <h4 className="text-sm font-semibold text-gray-800">Ce que j'ai fait</h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-3">
              {cs.approach.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>

            <h4 className="text-sm font-semibold text-gray-800">Le résultat</h4>
            <p className="text-gray-600 mb-4">{cs.result}</p>

            <div className="mt-auto flex flex-wrap items-center gap-2">
              {cs.tools.map((tool, i) => (
                <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">
                  {tool}
                </span>
              ))}
              {cs.githubUrl && (
                <a
                  href={cs.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1 text-sm"
                >
                  <Github size={16} />
                  Code
                </a>
              )}
            </div>
          </article>
);

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Cas d'étude</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Des problèmes concrets rencontrés en entreprise, et comment je les ai résolus avec la data et l'IA.
        </p>
      </div>

      {groups.map((group) => (
        <div key={group.title} className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{group.title}</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.filter(group.filter).map((cs, index) => (
              <CaseCard key={index} cs={cs} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default CaseStudies;
