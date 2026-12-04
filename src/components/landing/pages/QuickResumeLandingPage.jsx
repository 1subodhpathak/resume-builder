import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClerk, useUser } from '@clerk/clerk-react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import BuilderNavbar from '../../builder/BuilderNavbar';
import ResumeThumbnail from '../../resume/ResumeThumbnail';
import { TEMPLATES } from '../../../data/templateCatalog';

const QUICK_ROLES = [
  {
    id: 'software-developer',
    label: 'Software Developer',
    defaultTemplate: 'software-engineer',
    title: 'Software Developer',
    summary: {
      fresher:
        'Detail-oriented Software Developer with strong foundations in JavaScript, React, Node.js, and RESTful APIs. Passionate about writing clean, modular code, optimizing database queries, and building accessible web applications.',
      mid:
        'Results-driven Software Developer with 3+ years of experience designing scalable full-stack web applications using React, Node.js, TypeScript, and AWS. Reduced API latency by 38% and improved deployment reliability across high-traffic SaaS products.',
      senior:
        'Senior Software Developer with 6+ years of experience architecting distributed cloud systems, leading cross-functional engineering pods, and shipping mission-critical web platforms serving 500,000+ monthly active users with 99.95% uptime.',
    },
    skills: {
      core: ['Full-Stack Architecture', 'System Design', 'REST & GraphQL APIs', 'Agile Delivery', 'Performance Tuning'],
      technical: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
      soft: ['Problem Solving', 'Code Review', 'Cross-Team Collaboration', 'Mentoring', 'Technical Ownership'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Software Developer',
        company: 'Brightline Tech Systems',
        date: '2022 – Present',
        desc:
          '• Architected and shipped customer-facing React & Node.js modules serving 50,000+ monthly active users.\n• Optimized PostgreSQL queries and Redis caching layers, cutting average API response time by 38%.\n• Automated CI/CD pipelines with GitHub Actions and Docker, reducing release deployment time from 45 mins to 6 mins.\n• Collaborated with product and QA engineers in two-week sprints to maintain 99.9% production uptime.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Junior Software Engineer',
        company: 'LaunchPoint Digital',
        date: '2020 – 2022',
        desc:
          '• Built 25+ reusable UI components in React and Tailwind CSS with full responsive and accessibility support.\n• Integrated Razorpay/Stripe payment gateways and OAuth/JWT authentication flows with automated integration tests.\n• Reduced frontend bundle size by 28% via route-level code splitting and lazy loading.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'Software Engineering Intern',
        company: 'CloudMatrix Labs',
        date: '2019 – 2020',
        desc:
          '• Developed internal REST endpoints in Express.js and MongoDB for real-time webhook event logging.\n• Wrote Jest unit test suites achieving 85%+ coverage across core utility modules.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'B.Tech in Computer Science & Engineering', school: 'Institute of Engineering & Technology', date: '2016 – 2020', pageBreak: false },
      { id: 'edu-2', degree: 'Higher Secondary Certificate (Science & Math)', school: 'National Public Senior Secondary School', date: '2014 – 2016', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Real-Time SaaS Analytics Dashboard',
        desc: 'Built a multi-tenant React + Node.js telemetry dashboard processing 100k+ daily events with role-based access control and sub-200ms chart filtering.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'Automated Resume Parser & API Gateway',
        desc: 'Designed an Express microservice extracting structured JSON profiles from PDF/DOCX documents with S3 storage integration and rate-limited endpoints.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', date: '2023', pageBreak: false },
      { id: 'cert-2', name: 'Full-Stack Web Engineering Specialization', issuer: 'Meta / Coursera', date: '2021', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Engineering Excellence Award', issuer: 'Brightline Tech Systems', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
  {
    id: 'data-analyst',
    label: 'Data Analyst',
    defaultTemplate: 'reporting-mis',
    title: 'Data Analyst',
    summary: {
      fresher:
        'Analytical Data Analyst skilled in SQL, Python, Excel, and Power BI. Experienced in cleaning large datasets, building interactive KPI dashboards, and translating raw metrics into clear business recommendations.',
      mid:
        'Detail-oriented Data Analyst with 3+ years of experience transforming multi-million-row datasets into executive Power BI/Tableau dashboards, automated SQL pipelines, and cohort insights that lift retention and revenue.',
      senior:
        'Lead Data Analyst with 6+ years of experience owning enterprise BI architecture, automated ETL workflows, and cross-functional revenue/product experimentation across high-growth digital businesses.',
    },
    skills: {
      core: ['KPI Dashboarding', 'Cohort & Funnel Analysis', 'A/B Testing', 'MIS Automation', 'Data Modeling'],
      technical: ['SQL (PostgreSQL / BigQuery)', 'Power BI', 'Tableau', 'Python (Pandas, NumPy)', 'Advanced Excel', 'Looker Studio'],
      soft: ['Stakeholder Storytelling', 'Business Acumen', 'Attention to Detail', 'Cross-Functional Alignment', 'Problem Solving'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Data Analyst',
        company: 'Meridian Analytics Group',
        date: '2022 – Present',
        desc:
          '• Built automated Power BI & SQL executive dashboards tracking user acquisition, churn, and cohort LTV across 4 product lines.\n• Conducted deep-dive funnel drop-off analysis that informed onboarding fixes, lifting 90-day retention by 14%.\n• Automated weekly MIS and revenue reconciliation reports using Python & SQL, saving 12+ hours per week.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Junior Business Data Analyst',
        company: 'Northstar Commerce',
        date: '2020 – 2022',
        desc:
          '• Audited and standardized 500,000+ CRM and order records using SQL and Python pandas, improving reporting accuracy to 99.6%.\n• Partnered with performance marketing teams to attribute ₹1.2Cr+ in paid campaign ROI across Meta and Google Ads.\n• Created self-serve Excel & Tableau trackers for regional operations managers.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'Data Analytics Intern',
        company: 'FinSight Advisory',
        date: '2019 – 2020',
        desc:
          '• Analyzed customer support ticket trends and SLA bottlenecks using SQL window functions and Excel PivotTables.\n• Presented monthly insight decks to senior leadership highlighting top 5 cost-saving opportunities.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'B.Sc. in Statistics & Data Analytics', school: 'National University of Science', date: '2016 – 2020', pageBreak: false },
      { id: 'edu-2', degree: 'Post-Graduate Certificate in Business Intelligence', school: 'Analytics Institute', date: '2020 – 2021', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'E-Commerce Churn & Cohort Retention Engine',
        desc: 'Designed an end-to-end SQL + Power BI retention model analyzing 1.2M transactions to flag high-risk customer segments and boost repeat purchase rate by 11%.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'Automated Marketing Attribution & ROAS Tracker',
        desc: 'Built a Python & BigQuery pipeline consolidating Meta Ads, Google Ads, and CRM revenue data into a daily executive profitability scorecard.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'Microsoft Certified: Power BI Data Analyst Associate', issuer: 'Microsoft', date: '2023', pageBreak: false },
      { id: 'cert-2', name: 'Google Data Analytics Professional Certificate', issuer: 'Coursera', date: '2021', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Impact Analyst of the Quarter', issuer: 'Meridian Analytics Group', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
  {
    id: 'data-scientist',
    label: 'Data Scientist',
    defaultTemplate: 'data-scientist',
    title: 'Data Scientist',
    summary: {
      fresher:
        'Data Scientist with strong statistical modeling, Python, Scikit-learn, and SQL expertise. Experienced in feature engineering, predictive modeling, and communicating experimental findings clearly.',
      mid:
        'Data Scientist with 3+ years of experience building and deploying production machine learning models for churn prediction, demand forecasting, and NLP classification with measurable revenue impact.',
      senior:
        'Senior Data Scientist with 6+ years of experience leading end-to-end ML & GenAI initiatives, causal experimentation frameworks, and scalable model serving pipelines across enterprise datasets.',
    },
    skills: {
      core: ['Predictive Modeling', 'Feature Engineering', 'Causal Inference', 'A/B Experimentation', 'MLOps'],
      technical: ['Python', 'Scikit-learn', 'XGBoost', 'PyTorch', 'TensorFlow', 'SQL', 'Spark', 'AWS SageMaker'],
      soft: ['Hypothesis Framing', 'Executive Storytelling', 'Research Rigor', 'Mentoring', 'Cross-Team Collaboration'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Data Scientist',
        company: 'PulseAI Labs',
        date: '2022 – Present',
        desc:
          '• Developed gradient-boosted churn & lead-scoring models achieving 92% ROC-AUC and driving a 15% lift in targeted retention.\n• Designed Bayesian A/B testing frameworks that accelerated product experiment velocity by 2x.\n• Deployed FastAPI + Docker ML inference microservices handling 200k+ daily predictions with automated drift alerts.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Data Science Associate',
        company: 'FinEdge Analytics',
        date: '2020 – 2022',
        desc:
          '• Built multi-horizon time-series demand forecasting pipelines using Prophet & LightGBM, reducing inventory stockouts by 19%.\n• Engineered 45+ behavioral features from raw clickstream logs using PySpark and SQL.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'Machine Learning Intern',
        company: 'DeepMetric Research',
        date: '2019 – 2020',
        desc:
          '• Fine-tuned transformer text classification models for automated support ticket routing with 91% F1-score.\n• Benchmarked embedding retrieval pipelines for internal knowledge search.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'M.Sc. in Data Science & Machine Learning', school: 'Institute of Quantitative Sciences', date: '2018 – 2020', pageBreak: false },
      { id: 'edu-2', degree: 'B.Tech in Computer Science', school: 'National Institute of Technology', date: '2014 – 2018', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Real-Time Credit Risk & Fraud Scoring Engine',
        desc: 'Trained an ensemble XGBoost + neural network classifier on 2M+ imbalanced transactions, cutting false positives by 22% while preserving 96% fraud recall.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'Semantic Resume-to-JD Matching Pipeline',
        desc: 'Built a hybrid BM25 + sentence-transformer ranking system scoring candidate-job fit with explainable keyword gap diagnostics.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', date: '2022', pageBreak: false },
      { id: 'cert-2', name: 'AWS Certified Machine Learning – Specialty', issuer: 'Amazon Web Services', date: '2023', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Best Applied ML Hackathon Winner', issuer: 'PulseAI Labs', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
  {
    id: 'product-manager',
    label: 'Product Manager',
    defaultTemplate: 'product-manager',
    title: 'Product Manager',
    summary: {
      fresher:
        'User-centric Associate Product Manager skilled in discovery interviews, PRDs, wireframing, and funnel analytics. Focused on shipping intuitive features that solve real user problems.',
      mid:
        'Product Manager with 3+ years of experience owning B2C/SaaS growth roadmaps, running high-velocity experiments, and partnering with engineering and design to lift activation and paid conversion.',
      senior:
        'Senior Product Manager with 6+ years of experience leading multi-pod product strategy, P&L ownership, and platform monetization across high-scale consumer and enterprise products.',
    },
    skills: {
      core: ['Product Strategy', 'Roadmapping', 'PRD Authoring', 'Growth & Funnel CRO', 'User Discovery'],
      technical: ['SQL', 'Mixpanel / Amplitude', 'GA4', 'Figma', 'Jira', 'A/B Testing'],
      soft: ['Stakeholder Leadership', 'Prioritization (RICE)', 'Customer Empathy', 'Clear Communication', 'Execution Speed'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Product Manager',
        company: 'ScaleStack Cloud',
        date: '2022 – Present',
        desc:
          '• Owned self-serve onboarding and pricing checkout funnel, lifting free-to-paid conversion by 18% within two quarters.\n• Authored crisp PRDs and led a cross-functional pod of 8 engineers and 2 designers to ship 14 major product releases.\n• Conducted 50+ customer discovery interviews and usability tests to validate high-ROI roadmap bets.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Associate Product Manager',
        company: 'FlowCraft App',
        date: '2020 – 2022',
        desc:
          '• Launched automated workspace analytics adopted by 70% of active team admins within 60 days.\n• Reduced onboarding drop-off by 23% through progressive disclosure and in-app checklist nudges.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'Product Analyst',
        company: 'CartWave Technologies',
        date: '2019 – 2020',
        desc:
          '• Built Mixpanel & SQL retention dashboards identifying key activation milestones correlated with 6-month retention.\n• Coordinated weekly sprint triage and post-release KPI reviews.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'MBA in Product Management & Strategy', school: 'Graduate School of Business', date: '2018 – 2020', pageBreak: false },
      { id: 'edu-2', degree: 'B.Tech in Information Technology', school: 'State Engineering University', date: '2014 – 2018', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'One-Click Checkout & Coupon Engine Launch',
        desc: 'Defined product specs and Razorpay integration flow for dynamic promo discounts, increasing checkout completion rate by 21%.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'AI Workflow Copilot Discovery Sprint',
        desc: 'Led prototype testing with 30 power users and shipped an MVP assistant that cut average user task time by 40%.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'Product Management Certificate', issuer: 'Pragmatic Institute', date: '2022', pageBreak: false },
      { id: 'cert-2', name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', date: '2021', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Product Launch of the Year', issuer: 'ScaleStack Cloud', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing Manager',
    defaultTemplate: 'marketing',
    title: 'Digital Marketing Manager',
    summary: {
      fresher:
        'Performance-driven Digital Marketer skilled in Meta Ads, Google Ads, SEO, and email lifecycle automation. Focused on driving qualified traffic and optimizing acquisition efficiency.',
      mid:
        'Digital Marketing Manager with 3+ years of experience scaling paid acquisition (Meta & Google Ads), SEO content funnels, and automated email drips delivering 3.5x+ ROAS and lower CAC.',
      senior:
        'Head of Growth & Digital Marketing with 6+ years of experience managing multi-channel performance budgets, attribution modeling, and full-funnel demand generation at scale.',
    },
    skills: {
      core: ['Performance Marketing', 'Funnel CRO', 'Lifecycle Email', 'SEO Strategy', 'Audience Segmentation'],
      technical: ['Meta Ads Manager', 'Google Ads', 'Google Analytics 4', 'HubSpot / Resend', 'Ahrefs / SEMrush', 'Tag Manager'],
      soft: ['Creative Copywriting', 'Analytical Thinking', 'Budget Ownership', 'Experimentation', 'Stakeholder Reporting'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Digital Marketing Manager',
        company: 'GrowthPulse Media',
        date: '2022 – Present',
        desc:
          '• Scaled Meta and Google Search campaigns with ₹15L+/month spend while reducing cost per acquisition (CAC) by 24%.\n• Built automated email nurture & win-back sequences driving 28% repeat engagement and higher lead-to-paid conversion.\n• Partnered with design to A/B test ad landing pages, lifting signup conversion from 3.1% to 5.4%.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Performance Marketing Specialist',
        company: 'BrandLift Studio',
        date: '2020 – 2022',
        desc:
          '• Executed technical SEO audits and programmatic landing pages growing organic search traffic by 110% YoY.\n• Managed retargeting funnels, lookalike audiences, and weekly ROAS attribution scorecards.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'Digital Marketing Executive',
        company: 'BrightReach Digital',
        date: '2019 – 2020',
        desc:
          '• Managed social ad creatives, UTM tracking taxonomy, and weekly campaign performance reporting.\n• Grew newsletter subscriber base from 4,000 to 22,000 through targeted lead magnets.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'BBA in Marketing & Digital Media', school: 'College of Management Studies', date: '2016 – 2019', pageBreak: false },
      { id: 'edu-2', degree: 'Advanced Certification in Performance Marketing', school: 'Digital Growth Academy', date: '2020', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Zero-to-One Meta Ads & Quick-Preview Funnel',
        desc: 'Launched interactive ad-to-landing-page funnel generating 12,000+ qualified leads at 32% lower CPL than benchmark.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'Programmatic SEO Content Cluster',
        desc: 'Published 60+ high-intent role & template landing pages ranking top-5 for 40+ commercial keywords within 6 months.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'Google Ads Search & Measurement Certification', issuer: 'Google Skillshop', date: '2023', pageBreak: false },
      { id: 'cert-2', name: 'Meta Certified Media Buying Professional', issuer: 'Meta Blueprint', date: '2022', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Top ROAS Campaign Lead', issuer: 'GrowthPulse Media', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
  {
    id: 'ui-ux-designer',
    label: 'UI/UX & Graphic Designer',
    defaultTemplate: 'designer',
    title: 'UI/UX Designer',
    summary: {
      fresher:
        'Creative UI/UX Designer proficient in Figma, wireframing, interactive prototyping, and visual design systems. Passionate about crafting accessible, high-converting digital experiences.',
      mid:
        'UI/UX Designer with 3+ years of experience designing responsive web applications, mobile user flows, and scalable Figma design systems that elevate usability and conversion rates.',
      senior:
        'Lead Product & UI/UX Designer with 6+ years of experience shaping end-to-end brand and SaaS experiences, design ops, usability research, and multi-platform component libraries.',
    },
    skills: {
      core: ['UI/UX Architecture', 'Design Systems', 'Wireframing & Flows', 'Usability Testing', 'Visual Hierarchy'],
      technical: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'Auto Layout & Tokens', 'HTML/CSS', 'Framer'],
      soft: ['Design Critique', 'User Empathy', 'Developer Handoff', 'Visual Storytelling', 'Attention to Detail'],
    },
    experience: [
      {
        id: 'exp-1',
        role: 'UI/UX Designer',
        company: 'CraftFlow Studio',
        date: '2022 – Present',
        desc:
          '• Redesigned core SaaS onboarding and checkout experiences in Figma, improving flow completion rate by 27%.\n• Built a tokenized Figma design system with 80+ reusable components, cutting UI engineering handoff time by 40%.\n• Conducted 30+ moderated usability sessions and translated findings into crisp, accessible interfaces.',
        pageBreak: false,
      },
      {
        id: 'exp-2',
        role: 'Junior Product Designer',
        company: 'PixelBridge Labs',
        date: '2020 – 2022',
        desc:
          '• Designed responsive marketing landing pages, interactive prototypes, and high-CTR Meta ad creatives.\n• Partnered closely with React engineers to ensure pixel-accurate implementation and smooth micro-interactions.',
        pageBreak: false,
      },
      {
        id: 'exp-3',
        role: 'UI/UX Design Intern',
        company: 'StudioForma',
        date: '2019 – 2020',
        desc:
          '• Created mobile app wireframes, user journey maps, and iconography sets for 4 client products.\n• Assisted senior designers in accessibility (WCAG AA) contrast and typography audits.',
        pageBreak: false,
      },
    ],
    education: [
      { id: 'edu-1', degree: 'B.Des in Interaction & Visual Design', school: 'National School of Design', date: '2016 – 2020', pageBreak: false },
      { id: 'edu-2', degree: 'Certificate in Human-Computer Interaction', school: 'Interaction Design Foundation', date: '2021', pageBreak: false },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'CareerSense Multi-Theme Design System',
        desc: 'Created light/dark executive tokens, typography scales, and 60+ responsive card & form components in Figma.',
        pageBreak: false,
      },
      {
        id: 'proj-2',
        name: 'FinTech Mobile App Onboarding Redesign',
        desc: 'Streamlined KYC & account setup from 9 steps to 4 intuitive screens, raising Day-1 activation by 22%.',
        pageBreak: false,
      },
    ],
    certifications: [
      { id: 'cert-1', name: 'Google UX Design Professional Certificate', issuer: 'Coursera', date: '2022', pageBreak: false },
      { id: 'cert-2', name: 'UI/UX Design Systems Mastery', issuer: 'Figma Academy', date: '2023', pageBreak: false },
    ],
    awards: [
      { id: 'awd-1', name: 'Best Product Redesign Showcase', issuer: 'CraftFlow Studio', pageBreak: false },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Hindi', level: 'Native' },
    ],
  },
];

const EXPERIENCE_LEVELS = [
  { id: 'fresher', label: 'Fresher (0–1 yr)' },
  { id: 'mid', label: 'Mid-Level (2–4 yrs)' },
  { id: 'senior', label: 'Senior (5+ yrs)' },
];

const UNLOCKED_TEMPLATE_IDS = ['Ats', 'professional', 'boardroom-one'];

const EMPTY_RESUME_DATA = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
  },
  skills: { core: [], technical: [], soft: [] },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  awards: [],
  languages: [],
};

export default function QuickResumeLandingPage() {
  const navigate = useNavigate();
  const { isSignedIn } = useUser();
  const { openSignIn } = useClerk();

  // 6 simple non-AI inputs — start empty with no pre-filled dummy data
  const [selectedRoleId, setSelectedRoleId] = useState('software-developer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('mid');

  // Preview only populates after clicking "Generate Resume"
  const [isGenerated, setIsGenerated] = useState(false);
  const [formError, setFormError] = useState('');
  const [activeTemplateId, setActiveTemplateId] = useState('Ats');

  // Login gate modal
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const [loginPromptAction, setLoginPromptAction] = useState('unlock all templates & download your resume');

  const activeRole = useMemo(
    () => QUICK_ROLES.find((r) => r.id === selectedRoleId) || QUICK_ROLES[0],
    [selectedRoleId]
  );

  const unlockedTemplates = useMemo(() => {
    const ids = new Set([activeRole.defaultTemplate, ...UNLOCKED_TEMPLATE_IDS]);
    return Array.from(ids)
      .slice(0, 3)
      .map((id) => TEMPLATES.find((t) => t.id === id) || { id, name: id });
  }, [activeRole]);

  const galleryShowcase = useMemo(() => {
    const unlockedSet = new Set(unlockedTemplates.map((t) => t.id));
    const lockedList = TEMPLATES.filter((t) => !unlockedSet.has(t.id)).slice(0, 5);
    return {
      unlocked: unlockedTemplates,
      locked: lockedList,
      remainingCount: Math.max(0, TEMPLATES.length - unlockedTemplates.length),
    };
  }, [unlockedTemplates]);

  // Rich full-page deterministic resume data (only populated once "Generate Resume" is clicked)
  const sampleResumeData = useMemo(() => {
    if (!isGenerated) return EMPTY_RESUME_DATA;
    const summaryText = activeRole.summary[experienceLevel] || activeRole.summary.mid;
    return {
      personal: {
        name: fullName.trim() || 'Candidate Name',
        title: activeRole.title,
        email: email.trim() || 'candidate@email.com',
        phone: phone.trim() || '+91 98765 43210',
        location: location.trim() || 'India',
        summary: summaryText,
      },
      skills: {
        core: (activeRole.skills.core || []).slice(0, 3),
        technical: (activeRole.skills.technical || []).slice(0, 4),
        soft: (activeRole.skills.soft || []).slice(0, 3),
      },
      experience: experienceLevel === 'fresher' ? activeRole.experience.slice(0, 1) : activeRole.experience.slice(0, 2),
      education: (activeRole.education || []).slice(0, 1),
      projects: (activeRole.projects || []).slice(0, 1),
      certifications: (activeRole.certifications || []).slice(0, 1),
      awards: [],
      languages: (activeRole.languages || []).slice(0, 1),
    };
  }, [isGenerated, activeRole, experienceLevel, fullName, email, phone, location]);

  const handleRoleChange = (roleId) => {
    setSelectedRoleId(roleId);
    const roleObj = QUICK_ROLES.find((r) => r.id === roleId);
    if (roleObj?.defaultTemplate) {
      setActiveTemplateId(roleObj.defaultTemplate);
    }
  };

  const handleGenerateResume = (e) => {
    if (e) e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name to generate your resume.');
      return;
    }
    setFormError('');
    setIsGenerated(true);
    if (activeRole?.defaultTemplate) {
      setActiveTemplateId(activeRole.defaultTemplate);
    }
  };

  const handleGatedAction = (actionLabel, targetPath = '/templates') => {
    try {
      sessionStorage.setItem('cs_quick_resume_draft', JSON.stringify(sampleResumeData));
    } catch {
      // Ignore storage errors
    }

    if (isSignedIn) {
      navigate(targetPath);
      return;
    }

    setLoginPromptAction(actionLabel);
    setLoginPromptOpen(true);
  };

  const handleProceedToLogin = () => {
    setLoginPromptOpen(false);
    if (openSignIn) {
      openSignIn({
        afterSignInUrl: '/templates',
        afterSignUpUrl: '/templates',
      });
    } else {
      navigate('/templates');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F6F9] text-[#071426] font-sans">
      <BuilderNavbar
        showSteps={false}
        showDashboard={false}
        showHelp={false}
        contextLabel="Quick Resume Preview"
        onHome={() => navigate('/')}
      />

      <div className="bg-[linear-gradient(rgba(18,59,109,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(18,59,109,0.025)_1px,transparent_1px),linear-gradient(180deg,#F8FAFC_0%,#F3F6F9_100%)] bg-[size:30px_30px,30px_30px,auto]">
        <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-8">
          {/* Hero Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#DCE4EC] pb-6 md:flex-row md:items-end">
            <div>
              <h1 className="mt-3 text-2xl font-black tracking-tight text-[#071426] sm:text-3xl lg:text-4xl">
                See Your Job-Ready Resume in{' '}
                <span className="text-[#123B6D]">30 Seconds</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm font-medium text-[#475569]">
                Select your target job role, fill in 5 quick details, and click <strong>Generate Resume</strong> to preview your job-ready resume on our ATS-friendly templates.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8D9E8] bg-[#EEF5FB] px-3.5 py-1.5 text-xs font-bold text-[#173A62]">
                <ShieldCheck size={14} className="text-[#123B6D]" />
                {TEMPLATES.length}+ Free Templates Inside
              </span>
            </div>
          </div>

          {/* Main 2-Column Interactive Preview Section */}
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            {/* LEFT COLUMN: 6 Quick Fields */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleGenerateResume}
                className="rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-[0_10px_30px_rgba(7,20,38,0.06)] sm:p-6 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#E1E7EF] pb-3.5">
                  <div>
                    <h2 className="text-base font-black text-[#071426]">1. Enter Your Quick Details</h2>
                    <p className="text-xs text-[#64748B] mt-0.5">Click Generate Resume to build your preview</p>
                  </div>
                </div>

                {/* Field 1: Job Role Dropdown */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#173A62]">
                    <Briefcase size={13} className="text-[#B9964A]" />
                    <span>Target Job Role</span>
                  </label>
                  <select
                    value={selectedRoleId}
                    onChange={(e) => handleRoleChange(e.target.value)}
                    className="w-full rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#071426] focus:border-[#123B6D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D]/15"
                  >
                    {QUICK_ROLES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Field 2: Full Name */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#173A62]">
                    <User size={13} className="text-[#123B6D]" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071426] focus:border-[#123B6D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D]/15"
                  />
                </div>

                {/* Field 3 & 4: Email + Phone */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#173A62]">
                      <Mail size={13} className="text-[#123B6D]" />
                      <span>Email Address</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071426] focus:border-[#123B6D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D]/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#173A62]">
                      <Phone size={13} className="text-[#123B6D]" />
                      <span>Phone Number</span>
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071426] focus:border-[#123B6D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D]/15"
                    />
                  </div>
                </div>

                {/* Field 5: City / Location */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#173A62]">
                    <MapPin size={13} className="text-[#123B6D]" />
                    <span>City / Location</span>
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bengaluru, India"
                    className="w-full rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#071426] focus:border-[#123B6D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D]/15"
                  />
                </div>

                {/* Field 6: Experience Level */}
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#173A62]">
                    Experience Level
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setExperienceLevel(lvl.id)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition cursor-pointer ${experienceLevel === lvl.id
                          ? 'border-[#123B6D] bg-[#123B6D] text-white shadow-xs'
                          : 'border-[#DCE4EC] bg-[#F8FAFC] text-[#475569] hover:bg-slate-100'
                          }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-rose-600">{formError}</p>
                )}

                {/* Primary Generate Button + Secondary Gated CTAs */}
                <div className="space-y-2.5 border-t border-[#E1E7EF] pt-4">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#071426] hover:bg-[#123B6D] px-5 py-3 text-sm font-black text-[#E1BC68] shadow-md transition cursor-pointer"
                  >
                    <Sparkles size={16} />
                    <span>{isGenerated ? 'Update Generated Resume' : 'Generate Resume'}</span>
                  </button>

                  {isGenerated && (
                    <button
                      type="button"
                      onClick={() => handleGatedAction('download your PDF & edit all sections', '/builder')}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123B6D] hover:bg-[#0e2d53] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition cursor-pointer"
                    >
                      <Download size={16} />
                      <span>Download Sample PDF (Free)</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleGatedAction('explore all free professional templates', '/templates')}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE4EC] bg-white hover:bg-[#EEF5FB] px-5 py-2.5 text-xs font-bold text-[#123B6D] transition cursor-pointer"
                  >
                    <FileText size={15} />
                    <span>Explore {TEMPLATES.length}+ Free Templates</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT COLUMN: Live Sample Resume Preview (Blank until Generate Resume is clicked) */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCE4EC] bg-white p-4 shadow-[0_12px_36px_rgba(7,20,38,0.08)] sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E1E7EF] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF5FB] text-[#123B6D]">
                      <Eye size={16} />
                    </span>
                    <div>
                      <h2 className="text-sm font-black text-[#071426]">
                        Your resume will look like this
                      </h2>
                      <p className="text-[11px] font-medium text-[#64748B]">
                        {isGenerated ? (
                          <>
                            Tailored preview for <strong className="text-[#123B6D]">{activeRole.label}</strong>
                          </>
                        ) : (
                          'Blank canvas — click Generate Resume on the left to populate'
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Quick Template Switcher (3 Unlocked Templates) */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {unlockedTemplates.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setActiveTemplateId(tpl.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${activeTemplateId === tpl.id
                          ? 'bg-[#071426] text-[#E1BC68]'
                          : 'bg-[#F8FAFC] text-[#475569] border border-[#DCE4EC] hover:bg-slate-100'
                          }`}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live A4 Resume Preview Frame */}
                <div className="mx-auto max-w-[620px] overflow-hidden rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] p-2 sm:p-4 shadow-inner">
                  {isGenerated ? (
                    <div className="aspect-[210/297] w-full overflow-hidden rounded-lg bg-white shadow-md">
                      <ResumeThumbnail data={sampleResumeData} templateId={activeTemplateId} />
                    </div>
                  ) : (
                    <div className="flex aspect-[210/297] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white p-8 text-center shadow-sm">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF5FB] text-[#123B6D] mb-4">
                        <FileText size={26} />
                      </div>
                      <h3 className="text-base font-black text-[#071426]">
                        Blank Resume Canvas
                      </h3>
                      <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#64748B]">
                        Enter your name and details on the left, choose your target job role, and click <strong>Generate Resume</strong> to see your full resume here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION: Unlocked vs Locked Template Gallery Teaser */}
          <div className="mt-10 rounded-2xl border border-[#DCE4EC] bg-white p-5 shadow-[0_10px_30px_rgba(7,20,38,0.05)] sm:p-7">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E1E7EF] pb-5 md:flex-row md:items-center">
              <div>
                <div className="text-[11px] font-black uppercase tracking-[0.16em] text-[#A87922]">
                  Professional Template Gallery
                </div>
                <h2 className="mt-1 text-xl font-black text-[#071426] sm:text-2xl">
                  {galleryShowcase.remainingCount}+ More Free Templates Waiting for You
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                  Preview 3 templates right here, or sign in for free to unlock our entire gallery of ATS-tested designs.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleGatedAction('explore the full template gallery', '/templates')}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#071426] hover:bg-[#123B6D] px-5 py-3 text-xs font-black uppercase tracking-wider text-[#E1BC68] shadow-md transition cursor-pointer"
              >
                <span>Explore Full Gallery ({TEMPLATES.length}+ Templates)</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* 3 Unlocked Templates */}
              {galleryShowcase.unlocked.map((tpl) => {
                const isSelected = activeTemplateId === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setActiveTemplateId(tpl.id)}
                    className={`group cursor-pointer overflow-hidden rounded-2xl border transition-all ${isSelected
                      ? 'border-[#123B6D] ring-2 ring-[#123B6D]/20 bg-[#EEF5FB]/50'
                      : 'border-[#DCE4EC] bg-white hover:border-[#123B6D]/50'
                      }`}
                  >
                    <div className="relative h-64 overflow-hidden bg-[#F8FAFC] p-2">
                      {isGenerated ? (
                        <ResumeThumbnail data={sampleResumeData} templateId={tpl.id} />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white p-4 text-center">
                          <FileText size={22} className="text-[#94A3B8] mb-2" />
                          <span className="text-[11px] font-semibold text-[#64748B]">
                            Generate resume to preview
                          </span>
                        </div>
                      )}
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                        <CheckCircle2 size={11} />
                        Preview Active
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E1E7EF] px-3.5 py-2.5">
                      <span className="text-xs font-bold text-[#071426]">{tpl.name}</span>
                      <span className="text-[11px] font-bold text-[#123B6D]">
                        {isSelected ? 'Selected' : 'Preview'}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* 5 Locked Templates */}
              {galleryShowcase.locked.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => handleGatedAction(`unlock the "${tpl.name}" template`, '/templates')}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#DCE4EC] bg-white transition-all hover:border-[#B9964A]"
                >
                  <div className="relative h-64 overflow-hidden bg-[#F8FAFC] p-2">
                    {isGenerated ? (
                      <div className="opacity-75 transition group-hover:opacity-60">
                        <ResumeThumbnail data={sampleResumeData} templateId={tpl.id} />
                      </div>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white" />
                    )}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#071426]/45 p-4 text-center backdrop-blur-[1.5px] transition group-hover:bg-[#071426]/55">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#071426] shadow-lg">
                        <Lock size={17} />
                      </div>
                      <span className="mt-2.5 rounded-full bg-[#071426]/90 px-3 py-1 text-[11px] font-bold text-[#E1BC68]">
                        Sign in to Unlock
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E1E7EF] px-3.5 py-2.5">
                    <span className="text-xs font-bold text-[#071426]">{tpl.name}</span>
                    <Lock size={12} className="text-[#94A3B8]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Login Gate Modal */}
      {loginPromptOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071426]/65 p-4 backdrop-blur-xs"
          onClick={() => setLoginPromptOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-[#DCE4EC] bg-white p-6 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLoginPromptOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="space-y-2 pr-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9964A]/40 bg-[#FFF8E8] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#9A7225]">
                <Lock size={11} />
                Free Account Required
              </span>
              <h3 className="text-xl font-black text-[#071426]">
                Sign in to {loginPromptAction}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Create your free CareerSense account in one click to unlock all{' '}
                <strong>{TEMPLATES.length}+ professional resume templates</strong>, customize every section, and download your ATS-ready PDF.
              </p>
            </div>

            <div className="rounded-xl border border-[#DCE4EC] bg-[#F8FAFC] p-3 text-xs text-[#173A62] space-y-1.5">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                <span>Your entered details for {activeRole.label} will be saved</span>
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                <span>Instant access to all {TEMPLATES.length}+ free templates</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLoginPromptOpen(false)}
                className="flex-1 rounded-xl border border-[#DCE4EC] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-slate-50 cursor-pointer"
              >
                Keep Previewing
              </button>
              <button
                type="button"
                onClick={handleProceedToLogin}
                className="flex-[1.5] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#123B6D] hover:bg-[#0e2d53] py-2.5 px-4 text-xs font-bold text-white shadow-md cursor-pointer"
              >
                <span>Sign In / Sign Up Free</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
