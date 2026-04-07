// Portfolio Data & Constants

export const SITE_NAME = 'Musharraf Shaik'
export const SITE_DESCRIPTION = 'Business Strategist & Analyst - ESSEC MiM Candidate'

export const CONTACT = {
  email: 'contact.shaikmusharraf@gmail.com',
  phone: '+33 780742351',
  linkedin: 'https://linkedin.com/in/shaikmusharraf/',
}

export const DASHBOARDS = [
  {
    title: 'Marselia M&A Strategy',
    description: 'Comprehensive M&A analysis for Marselia SA - synergy identification, valuation modeling, and strategic recommendations',
    url: 'https://marselia-strategy.netlify.app/',
    metrics: [
      '€14.05M annual synergy target',
      '14 M&A candidates screened',
      '3-scenario financial model',
    ],
  },
  {
    title: 'Comtesse du Barry Strategy',
    description: 'Product portfolio rationalization and luxury brand positioning strategy for global prestige goods company',
    url: 'https://comtesse-du-barry-stratergy.netlify.app/',
    metrics: [
      '450 → 250 SKU rationalization',
      '€16.2M → €23M revenue target',
      'DTC share: 12% → 25%',
    ],
  },
]

export const EXPERIENCES = [
  {
    id: 'crio-do',
    company: 'Crio.Do',
    role: 'Business Development Associate',
    period: 'Jun 2024 - Present',
    type: 'Full-time',
    location: 'Bangalore, India',
    metrics: [
      {
        value: '₹6.2M',
        label: 'Revenue Generated',
        desc: 'in 6 months',
      },
      {
        value: '20.3%',
        label: 'Regional Topline',
        desc: 'of quarterly targets',
      },
      {
        value: '28.6%',
        label: 'Conversion Rate',
        desc: '12% above team average',
      },
      {
        value: '11.6 → 9.2',
        label: 'Sales Cycle',
        desc: '20.7% reduction in days',
      },
      {
        value: '124+',
        label: 'Product Demos',
        desc: 'conducted',
      },
    ],
    overview: `Led enterprise B2B sales expansion at Crio.Do, a leading learning-by-doing platform for tech talent.
    Identified high-value market segments, negotiated multi-year contracts, and built deep institutional relationships
    that positioned Crio.Do as the preferred talent pipeline for tier-1 tech companies.`,
    skills: ['B2B Sales', 'Enterprise Strategy', 'Market Analysis', 'Negotiation', 'CRM', 'Revenue Growth'],
  },
  {
    id: 'knr-traders',
    company: 'KNR Traders',
    role: 'Events & Client Relations Associate',
    period: 'Jul 2023 - May 2024',
    type: 'Full-time',
    location: 'Hyderabad, India',
    metrics: [
      {
        value: '70+',
        label: 'Events Managed',
        desc: 'flawlessly executed',
      },
      {
        value: '92%',
        label: 'Success Rate',
        desc: 'operational excellence',
      },
      {
        value: '11x',
        label: 'Business Growth',
        desc: 'in 18 months',
      },
      {
        value: '2x',
        label: 'Revenue Increase',
        desc: 'year-over-year',
      },
      {
        value: '25%',
        label: 'Cost Reduction',
        desc: 'via vendor negotiations',
      },
      {
        value: '50%',
        label: 'Efficiency Boost',
        desc: 'operational automation',
      },
    ],
    overview: `Architected end-to-end event operations and client relationship management at KNR Traders,
    India's largest luxury fashion events curator. Transformed manual processes into systematic workflows,
    negotiated vendor partnerships, and scaled operations to manage 11x business growth.`,
    skills: ['Event Management', 'Vendor Negotiation', 'Operations', 'Client Relations', 'Process Automation', 'Cost Optimization'],
  },
]

export const PROJECTS = [
  {
    id: 'marselia-strategy',
    title: 'Marselia M&A Strategy',
    subtitle: 'ESSEC Business School - Applied Case Study',
    period: 'Sept 2024 - Oct 2024',
    category: 'Case Study',
    client: 'Marselia SA',
    dashboardUrl: 'https://marselia-strategy.netlify.app/',
    overview: `Comprehensive M&A analysis identifying strategic acquisition targets for Marselia SA,
    a mid-cap specialty chemicals manufacturer. Developed 4C Synergy Framework, screened 14 candidates,
    and modeled three scenarios (Bear/Base/Bull) with detailed financial projections.`,
    metrics: [
      { value: '€14.05M', label: 'Annual Synergy Target' },
      { value: '€8.86M', label: 'Margin Leakage Diagnosed' },
      { value: '14', label: 'M&A Candidates Screened' },
      { value: '€44M', label: 'Enterprise Valuation Ceiling' },
      { value: '33.7', label: 'Payback Period (months)' },
    ],
    approach: 'Synergy identification via 4C Framework (Costs, Commonalities, Capabilities, Complementarities). Financial modeling with sensitivity analysis. Risk assessment and integration planning.',
    team: 'Musharraf Shaik, Raghavendra Bisect, Zainab Mansoor',
    skills: ['M&A Analysis', 'Financial Modeling', 'Valuation', 'Excel', 'Strategic Planning', 'Business Case Development'],
  },
  {
    id: 'comtesse-du-barry',
    title: 'Comtesse du Barry Product Strategy',
    subtitle: 'ESSEC Business School - Luxury Brand Optimization',
    period: 'Oct 2024 - Nov 2024',
    category: 'Case Study',
    client: 'Comtesse du Barry',
    dashboardUrl: 'https://comtesse-du-barry-stratergy.netlify.app/',
    overview: `Strategic product portfolio rationalization and positioning for Comtesse du Barry,
    a prestigious French luxury goods house. Redesigned product architecture around "moments"
    (L'Apéro Maison, Le Moment Pour Moi, Le Cadeau Bien Pensé) to drive DTC channel penetration
    and appeal to younger demographics.`,
    metrics: [
      { value: '450 → 250', label: 'SKU Rationalization' },
      { value: '€16.2M → €23M', label: 'Revenue Target (+42%)' },
      { value: '45% → 30%', label: 'Seasonal Dependency Reduction' },
      { value: '12% → 25%', label: 'DTC Channel Growth' },
      { value: '18% → 43%', label: 'Millennial Desirability' },
    ],
    approach: 'SKU rationalization via ABC analysis. Segmentation strategy (Prestige, Core, Value). Moment-driven positioning. DTC expansion roadmap.',
    team: 'Musharraf Shaik, Raghavendra Bisect, Zainab Mansoor',
    skills: ['Product Strategy', 'Portfolio Optimization', 'Market Segmentation', 'Pricing', 'Channel Strategy', 'Luxury Brand Positioning'],
  },
  {
    id: 'iot-fault-detection',
    title: 'IoT & Cloud Computing - Remote Monitoring System',
    subtitle: 'Final Year Project - Panimalar Institute of Technology',
    period: '2022-2023',
    category: 'Technical Project',
    overview: `Engineered a scalable IoT-based remote monitoring system for industrial fault detection
    using Arduino, Raspberry Pi, and AWS cloud infrastructure. Achieved 95% accuracy in fault prediction
    with real-time alerting capabilities.`,
    metrics: [
      { value: '€280', label: 'Development Cost' },
      { value: '₹3.2L', label: 'Revenue Generated' },
      { value: '95%', label: 'Monitoring Accuracy' },
      { value: '60%', label: 'Safety Improvement' },
      { value: '16x', label: 'ROI' },
    ],
    approach: 'Hardware integration (Arduino + Raspberry Pi). Cloud deployment (AWS IoT). Machine learning for predictive maintenance.',
    skills: ['IoT', 'Arduino', 'AWS', 'Python', 'Machine Learning', 'Cloud Architecture'],
  },
  {
    id: 'connexxion',
    title: 'Connexxion - E-Learning Platform',
    subtitle: 'Pandemic Response Initiative',
    period: '2021-2022',
    category: 'Social Impact Project',
    overview: `Founded Connexxion, an online learning platform providing free STEM education during COVID-19 lockdowns.
    Scaled to 300+ students with 346 recorded lectures achieving 70-75% engagement
    (2.5-5x above MOOC industry average).`,
    metrics: [
      { value: '300+', label: 'Students Served' },
      { value: '346', label: 'Recorded Lectures' },
      { value: '70-75%', label: 'Engagement Rate' },
      { value: '3', label: 'NGO Partnerships' },
      { value: '2.5-5x', label: 'MOOC Average Multiple' },
    ],
    approach: 'Curriculum design. Video production (DaVinci Resolve). Community engagement. NGO partnerships.',
    skills: ['Curriculum Design', 'Content Creation', 'Community Building', 'Video Editing', 'Project Management'],
  },
]

export const EDUCATION = [
  {
    school: 'ESSEC Business School',
    degree: 'Master in Management (MiM)',
    period: '2025-2027',
    specialization: 'Marketing & Digital Strategy',
    location: 'Singapore',
    highlights: ['Top 10 Global MiM Program', 'Global Immersion Requirement', 'Dual Degree Path Available'],
  },
  {
    school: 'Panimalar Institute of Technology',
    degree: 'B.Tech in Electronics & Communication Engineering',
    period: '2019-2023',
    gpa: '8.6/10',
    location: 'Chennai, India',
    highlights: ['University Rank 1', 'Best BTech Project Award', 'Dean\'s List (All Semesters)'],
  },
  {
    school: 'Narayan Junior College',
    degree: 'Intermediate (MPC)',
    period: '2017-2019',
    gpa: '90.4%',
    location: 'Hyderabad, India',
    highlights: ['Merit Scholarship', 'Science Fair Winner'],
  },
]

export const GMAT = {
  score: '735/800',
  percentile: '96th',
  highlight: 'Top 5% Global',
}

export const CERTIFICATIONS = [
  'ESSEC SPOC: Digital Marketing',
  'ESSEC SPOC: Financial Analysis',
  'Google Analytics Certification',
  'HubSpot Inbound Marketing',
]

export const SKILLS = {
  analytics: ['SQL', 'Python', 'Power BI', 'Tableau', 'GA4', 'Google Sheets'],
  crm: ['HubSpot', 'Salesforce', 'n8n', 'Zapier'],
  design: ['Figma', 'Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut', 'Canva'],
  development: ['HTML/CSS', 'Next.js', 'Excel VBA'],
  languages: ['English (Native)', 'Hindi (Native)', 'Telugu (Native)', 'Tamil (Native)', 'French (A2)'],
}

export const EXTRACURRICULARS = [
  {
    id: 'edgi',
    title: 'EDGI (Educating Deserving Generation of India)',
    role: 'Founding Member & Cause Leader',
    period: '2020-2023',
    metrics: [
      { value: '150+', label: 'Girls Educated' },
      { value: '₹4L', label: 'Funds Raised' },
      { value: '3', label: 'Government Schools Partnered' },
    ],
    description: 'Founded initiative providing mentorship and STEM scholarships to underprivileged girls in rural Telangana. Built curriculum, secured institutional partnerships, and raised funds for scholarship disbursement.',
  },
  {
    id: 'tita',
    title: 'TITA (Telugu in Tamil Nadu Alliance)',
    role: 'Founder & President',
    period: '2024-Present',
    metrics: [
      { value: '200+', label: 'Members' },
      { value: '12', label: 'Events Held' },
    ],
    description: 'Founded cultural association at ESSEC Singapore to foster Telugu language, arts, and community bonding among diaspora.',
  },
  {
    id: 'bhumi',
    title: 'Bhumi Foundation',
    role: 'Cause Leader & Volunteer',
    period: '2021-2023',
    metrics: [
      { value: '50+', label: 'Events Led' },
      { value: '500+', label: 'People Impacted' },
    ],
    description: 'Led social impact initiatives focusing on education, environment, and community development. Coordinated volunteer teams, organized community service drives.',
  },
  {
    id: 'gradaro',
    title: 'Gradaro',
    role: 'Co-Founder',
    period: '2022-2023',
    metrics: [
      { value: '100+', label: 'Students Connected' },
    ],
    description: 'Co-founded mentorship platform connecting engineering students with industry professionals for career guidance and skill development.',
  },
  {
    id: 'science-teaching',
    title: 'Pro Bono Science Teaching',
    role: 'Volunteer Educator',
    period: '2021-2023',
    metrics: [
      { value: '200+', label: 'Students Taught' },
      { value: '2', label: 'Schools' },
    ],
    description: 'Provided free science education to low-income students during pandemic lockdowns, creating engaging content for remote learning.',
  },
]

export const SOCIAL_IMPACT = {
  totalLivesTouched: '850+',
  communities: 12,
  initiatives: 5,
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '#', submenu: [
    { label: 'Crio.Do', href: '/experience/crio-do' },
    { label: 'KNR Traders', href: '/experience/knr-traders' },
  ]},
  { label: 'Projects', href: '#', submenu: [
    { label: 'Marselia M&A Strategy', href: '/project/marselia-strategy' },
    { label: 'Comtesse du Barry', href: '/project/comtesse-du-barry' },
    { label: 'IoT Fault Detection', href: '/project/iot-fault-detection' },
    { label: 'Connexxion E-Learning', href: '/project/connexxion' },
  ]},
  { label: 'Extracurriculars', href: '/extracurriculars' },
  { label: 'Contact', href: '#contact' },
]
