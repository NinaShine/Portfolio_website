import React from 'react';
import { Github } from 'lucide-react';
import { useLang } from '../i18n';

type CaseStudy = {
  context: string;
  title: string;
  problem: string;
  approach: string[];
  result: string;
  tools: string[];
  githubUrl?: string;
};

const getCaseStudies = (t: (fr: string, en: string) => string): CaseStudy[] => [
  {
    context: t('Sanofi · Alternance MSc 2 (en cours)', 'Sanofi · Work-study, MSc 2 (in progress)'),
    title: t('Automatiser la documentation de livraison agile avec l\'IA', 'Automating agile delivery documentation with AI'),
    problem:
      t('À chaque release, les équipes rédigent de nombreux documents (spécifications, plans et rapports de release, notes de version, matrices de traçabilité) en ressaisissant des informations déjà présentes dans Jira et Confluence.', 'For every release, teams write many documents (specifications, release plans and reports, release notes, traceability matrices) by re-typing information that already exists in Jira and Confluence.'),
    approach: [
      t('Cartographie des documents produits à chaque sprint et à chaque release', 'Mapped the documents produced at each sprint and release'),
      t('Prototypage de la génération de documents par IA à partir des sources existantes', 'Prototyping AI document generation from existing sources'),
    ],
    result: t('Travail en cours.', 'Work in progress.'),
    tools: [t('IA générative', 'Generative AI'), 'Jira', 'Confluence', 'Python'],
  },
  {
    context: t('Sanofi · Alternance MSc 2 (en cours)', 'Sanofi · Work-study, MSc 2 (in progress)'),
    title: t('Mesurer le temps passé sur la documentation', 'Measuring time spent on documentation'),
    problem:
      t('Avant d\'automatiser, il fallait savoir quels documents coûtent le plus de temps, à qui, et pourquoi.', 'Before automating, we needed to know which documents take the most time, for whom, and why.'),
    approach: [
      t('Application Streamlit de questionnaire anonyme (environ 6 minutes) envoyée aux rôles agiles : Scrum Masters, Product Owners, développeurs, qualité, validation', 'Anonymous Streamlit survey app (about 6 minutes) sent to agile roles: Scrum Masters, Product Owners, developers, quality, validation'),
      t('Questions sur le temps passé par document, la fréquence, les sources utilisées et les étapes qui font perdre du temps', 'Questions on time per document, frequency, sources used and the steps that waste time'),
      t('Réponses enregistrées dans Excel, espace admin et seuil d\'anonymat avant tout affichage de statistiques', 'Answers stored in Excel, admin area and an anonymity threshold before any statistics are shown'),
    ],
    result: t('Les documents à automatiser en priorité sont identifiés à partir des réponses des équipes.', 'The documents to automate first are identified from the teams\' answers.'),
    tools: ['Python', 'Streamlit', 'Pandas', 'Excel'],
    githubUrl: 'https://github.com/NinaShine/questionnaire_documentation',
  },
  {
    context: t('Sanofi · Alternance Master 2 (2025-2026)', 'Sanofi · Work-study, Master\'s (2025-2026)'),
    title: t('Dashboards KPI temps réel pour les produits digitaux', 'Real-time KPI dashboards for digital products'),
    problem:
      t('Les équipes produit avaient besoin de suivre en temps réel les indicateurs de leurs produits digitaux.', 'Product teams needed to track their digital product KPIs in real time.'),
    approach: [
      t('Requêtes SQL complexes et optimisées sur Snowflake', 'Complex, optimised SQL queries on Snowflake'),
      t('Dashboards Streamlit accélérés par Snowflake Cortex AI', 'Streamlit dashboards powered by Snowflake Cortex AI'),
    ],
    result: t('Les KPIs des produits digitaux sont suivis en temps réel dans un seul outil.', 'Digital product KPIs are tracked in real time in a single tool.'),
    tools: ['Snowflake', 'Cortex AI', 'Streamlit', 'SQL'],
  },
  {
    context: t('Sanofi · Alternance Master 2 (2025-2026)', 'Sanofi · Work-study, Master\'s (2025-2026)'),
    title: t('Automatiser l\'analyse des déviations SESAM', 'Automating SESAM deviation analysis'),
    problem: t('Les analyses de déviations du système SESAM étaient récurrentes et faites à la main.', 'Deviation analyses for the SESAM system were recurring and done by hand.'),
    approach: [
      t('Automatisation des analyses répétitives', 'Automated the repetitive analyses'),
      t('Production de rapports d\'analyse standardisés', 'Produced standardised analysis reports'),
    ],
    result: t('Moins de temps de traitement manuel sur chaque analyse.', 'Less manual processing time on each analysis.'),
    tools: ['SQL', t('Automatisation', 'Automation')],
  },
  {
    context: t('Sanofi · Alternance Master 2 (2025-2026)', 'Sanofi · Work-study, Master\'s (2025-2026)'),
    title: t('Piloter les incidents IT avec Power BI', 'Managing IT incidents with Power BI'),
    problem: t('Les incidents IT étaient suivis sans vue d\'ensemble des tendances.', 'IT incidents were tracked without an overall view of trends.'),
    approach: [
      t('Analyse des incidents avec Excel et Power BI', 'Analysed incidents with Excel and Power BI'),
      t('Tableaux de bord interactifs et rapports pour les équipes', 'Interactive dashboards and reports for the teams'),
    ],
    result: t('Les tendances sont visibles et les processus de gestion des incidents s\'améliorent.', 'Trends are visible and incident management processes are improving.'),
    tools: ['Power BI', 'Excel'],
  },
  {
    context: 'Sanofi · MES Hackathon',
    title: t('Hackathon : des applis Streamlit sur Snowflake pour les données de production', 'Hackathon: Streamlit apps on Snowflake for production data'),
    problem:
      t('Rendre les données de production plus accessibles, plus lisibles et plus utiles au quotidien pour les équipes terrain.', 'Make production data more accessible, readable and useful day to day for shop-floor teams.'),
    approach: [
      t('Experte data analyst : accompagnement de deux groupes métiers, IT et data pendant toute la journée', 'Data analyst expert: coached two mixed business, IT and data teams throughout the day'),
      t('Construction d\'applications Streamlit connectées à Snowflake à partir de cas d\'usage concrets, avec CoCo, l\'IA de Snowflake', 'Built Streamlit apps connected to Snowflake from real use cases, with CoCo, Snowflake\'s AI'),
      t('Prototypage rapide : tester, ajuster, recommencer', 'Rapid prototyping: test, adjust, repeat'),
    ],
    result: t('En quelques heures, des personnes du terrain ont créé elles-mêmes leur outil interactif, sans infrastructure complexe et sans coder.', 'In a few hours, shop-floor staff built their own interactive tool, with no complex infrastructure and no coding.'),
    tools: ['Snowflake', 'Streamlit', t('CoCo (IA Snowflake)', 'CoCo (Snowflake AI)'), 'Agile'],
  },
  {
    context: t('INSEEC Paris · MSc 2 · Projet de groupe (nov. 2026)', 'INSEEC Paris · MSc 2 · Group project (Nov. 2026)'),
    title: t('Label Emmaüs : le brief data de l\'ouverture aux particuliers vendeurs', 'Label Emmaüs: the data brief for opening to individual sellers'),
    problem:
      t('Label Emmaüs, la boutique en ligne solidaire d\'Emmaüs, a vu son activité baisser de 6 % en 2024 face à Vinted. La plateforme prévoit de s\'ouvrir aux particuliers vendeurs en 2027, en commençant par le textile, sans prendre les ventes des 180 structures solidaires qui vendent déjà.', 'Label Emmaüs, Emmaüs\'s social-economy online shop, saw activity drop 6% in 2024 against Vinted. It plans to open to individual sellers in 2027, starting with clothing, without taking sales from the 180 charities already selling there.'),
    approach: [
      t('Rédaction du brief data complet du projet : la question en une phrase et trois objectifs mesurables', 'Wrote the full data brief: the question in one sentence and three measurable objectives'),
      t('Inventaire des données disponibles et des données manquantes, à partir de sources publiques (rapports Label Emmaüs, baromètre Refashion, Vinted)', 'Listed available and missing data from public sources (Label Emmaüs reports, Refashion barometer, Vinted)'),
      t('Contraintes éthiques et légales du ciblage : consentement, cookies et pixels de suivi selon la CNIL', 'Ethical and legal targeting constraints: consent, cookies and tracking pixels under CNIL rules'),
      t('Chiffres manquants estimés avec des hypothèses déclarées, usage de l\'IA documenté dans un journal', 'Missing figures estimated with stated assumptions, AI use documented in a log'),
    ],
    result: t('Un brief chiffré et sourcé, défendu devant une direction lors d\'une soutenance de 20 minutes.', 'A quantified, sourced brief, defended before a management panel in a 20-minute presentation.'),
    tools: ['Data marketing', t('Brief data', 'Data brief'), t('RGPD', 'GDPR'), t('IA générative', 'Generative AI')],
  },
  {
    context: t('INSEEC Paris · MSc 2 · Statistiques décisionnelles', 'INSEEC Paris · MSc 2 · Decision statistics'),
    title: t('Ombrelle Assurances : qui cibler pour vendre l\'assurance habitation', 'Ombrelle Assurances: who to target to sell home insurance'),
    problem:
      t('Un assureur veut passer de 1,4 à 1,7 contrat par client. Sa campagne test sur 18 000 clients a converti moins de 5 %, et le budget 2027 ne couvre pas les 310 000 clients qui n\'ont qu\'une assurance auto.', 'An insurer wants to go from 1.4 to 1.7 policies per customer. Its test campaign on 18,000 customers converted under 5%, and the 2027 budget cannot cover the 310,000 customers with car insurance only.'),
    approach: [
      t('Nettoyage d\'une extraction opérationnelle (valeurs manquantes, anomalies, variable achetée à un tiers)', 'Cleaned an operational extract (missing values, anomalies, a variable bought from a third party)'),
      t('Score d\'appétence au contrat habitation par régression logistique, évalué avec des indicateurs adaptés à un événement rare', 'Home insurance propensity score with logistic regression, evaluated with metrics suited to a rare event'),
      t('Plan de ciblage chiffré par canal à partir des coûts unitaires, avec une fourchette de gain net', 'Costed targeting plan by channel from unit costs, with a net gain range'),
    ],
    result: t('Une recommandation de volume et de canal de sollicitation, avec son incertitude et la condition qui l\'invaliderait.', 'A recommendation on volume and channel, with its uncertainty and the condition that would invalidate it.'),
    tools: ['Python', t('Régression logistique', 'Logistic regression'), 'Scoring'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Data preparation',
    title: t('Les Embruns : exploiter les avis clients de 12 hôtels', 'Les Embruns: using customer reviews from 12 hotels'),
    problem:
      t('Les directeurs d\'hôtels lisaient les avis à la main. Chaque plateforme note sur sa propre échelle et les textes arrivent bruts (caractères cassés, publicités, doublons).', 'Hotel managers read reviews by hand. Each platform rates on its own scale and texts arrive raw (broken characters, ads, duplicates).'),
    approach: [
      t('Pipeline pandas en huit phases : nettoyage du texte avec des expressions régulières, harmonisation des notes entre plateformes, rapprochement avis et séjours', 'Eight-phase pandas pipeline: text cleaning with regular expressions, rating harmonisation across platforms, matching reviews to stays'),
      t('Analyse des thèmes de satisfaction hôtel par hôtel', 'Satisfaction themes analysed hotel by hotel'),
      t('Préparation d\'un jeu de données pour entraîner un classifieur d\'avis négatifs (TF-IDF et régression logistique)', 'Prepared a dataset to train a negative review classifier (TF-IDF and logistic regression)'),
    ],
    result: t('Un jeu de données fiable et comparable entre plateformes, prêt pour l\'analyse et le classement automatique.', 'A reliable dataset, comparable across platforms, ready for analysis and automatic classification.'),
    tools: ['Python', 'Pandas', 'Regex', 'TF-IDF', 'Scikit-learn'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Data mining',
    title: t('Online Retail II : data mining sur un million de transactions', 'Online Retail II: data mining on a million transactions'),
    problem:
      t('Répondre à une question métier d\'un site e-commerce britannique à partir de plus d\'un million de transactions réelles (2009-2011).', 'Answer a business question for a UK e-commerce site using over a million real transactions (2009-2011).'),
    approach: [
      t('Nettoyage : annulations, valeurs manquantes, lignes hors produits, sous-ensemble justifié', 'Cleaning: cancellations, missing values, non-product rows, justified subset'),
      t('Méthodes vues en cours selon la question : règles d\'association (Apriori), K-Means, similarité cosinus, motifs séquentiels', 'Course methods chosen for the question: association rules (Apriori), K-Means, cosine similarity, sequential patterns'),
      t('Distinction entre conclusion data, décision métier et sur-interprétation', 'Clear line between data conclusion, business decision and over-interpretation'),
    ],
    result: t('Des décisions métier reliées à des résultats chiffrés, présentées dans une soutenance de 12 minutes.', 'Business decisions tied to quantified results, presented in 12 minutes.'),
    tools: ['Python', 'Apriori', 'K-Means', 'Notebook'],
  },
  {
    context: 'INSEEC Paris · MSc 2 · Web analytics',
    title: t('Divezone : diviser par deux un budget marketing de 800 000 $', 'Divezone: halving an $800,000 marketing budget'),
    problem:
      t('Le dirigeant d\'un site de plongée dépense 800 000 $ par an en marketing et veut descendre à 400 000 $ maximum, alors que ses équipes demandent de doubler le budget.', 'The owner of a diving website spends $800,000 a year on marketing and wants to cap it at $400,000, while the team asks to double it.'),
    approach: [
      t('Bilan 2022 du site dans Matomo : points forts et points faibles', '2022 review of the site in Matomo: strengths and weaknesses'),
      t('Comparaison de la rentabilité des canaux (réseaux sociaux, moteurs de recherche, sites partenaires) à partir du coût par clic, du CTR et de l\'engagement', 'Compared channel profitability (social media, search engines, partner sites) using cost per click, CTR and engagement'),
      t('Recommandations chiffrées pour réallouer le budget, avec l\'usage de l\'IA documenté', 'Quantified recommendations to reallocate the budget, with AI use documented'),
    ],
    result: t('Un plan d\'action chiffré pour l\'année suivante, présenté en 10 minutes au client.', 'A quantified action plan for the following year, presented to the client in 10 minutes.'),
    tools: ['Matomo', 'Web analytics', 'Excel', t('IA générative', 'Generative AI')],
  },
];

const gradientText: React.CSSProperties = {
  background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

const CaseCard = ({ cs }: { cs: CaseStudy }) => {
  const { t } = useLang();
  return (
          <article className="bg-white p-6 rounded-lg shadow-md flex flex-col">
            <p className="text-sm font-medium mb-1" style={gradientText}>{cs.context}</p>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{cs.title}</h3>

            <h4 className="text-sm font-semibold text-gray-800">{t('Le problème', 'The problem')}</h4>
            <p className="text-gray-600 mb-3">{cs.problem}</p>

            <h4 className="text-sm font-semibold text-gray-800">{t("Ce que j'ai fait", 'What I did')}</h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-3">
              {cs.approach.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>

            <h4 className="text-sm font-semibold text-gray-800">{t('Le résultat', 'The result')}</h4>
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
};

const CaseStudies = () => {
  const { t } = useLang();
  const caseStudies = getCaseStudies(t);
  const groups = [
    { title: t('En entreprise, chez Sanofi', 'In the workplace, at Sanofi'), filter: (cs: CaseStudy) => cs.context.startsWith('Sanofi') },
    { title: t("Cas clients en MSc 2 à l'INSEEC Paris", 'Client cases in my MSc 2 at INSEEC Paris'), filter: (cs: CaseStudy) => cs.context.startsWith('INSEEC') },
  ];
  return (
    <section id="case-studies" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">{t("Cas d'étude", 'Case studies')}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t("Des problèmes concrets, en entreprise et en cas clients, et comment je les ai résolus avec la data et l'IA.", 'Real problems, at work and in client cases, and how I solved them with data and AI.')}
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
