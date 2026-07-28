// Central place to edit business info. Update this file to rebrand the whole site.
export const site = {
  name: 'DataForge Consulting',
  shortName: 'DataForge',
  tagline: 'Turning raw data into decisions.',
  founder: 'Alex Morgan',
  founderTitle: 'Founder & Principal Data Consultant',
  yearsExperience: 10,
  email: 'gary.s.schwartz617@gmail.com',
  phoneDisplay: '+1 (201) 776-1251',
  whatsappNumber: '12017761251', // digits only, no + or dashes, used for wa.me links
  location: 'Remote — serving clients across the US',
  social: {
    linkedin: 'https://www.linkedin.com/',
    github: 'https://github.com/',
  },
}

export const whatsappLink = (message = "Hi! I'd like to talk about a data consulting project.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const services = [
  {
    id: 'analytics-bi',
    title: 'Data Analytics & BI Dashboards',
    icon: 'chart',
    summary:
      'Turn scattered spreadsheets and databases into live dashboards leadership actually uses.',
    details: [
      'Power BI / Tableau / Looker dashboard design',
      'KPI framework design & reporting automation',
      'Self-serve analytics enablement for your team',
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering & Pipelines',
    icon: 'pipeline',
    summary:
      'Reliable ETL/ELT pipelines and warehousing so your data is trustworthy and always up to date.',
    details: [
      'Cloud data warehouse design (Snowflake, BigQuery, Redshift)',
      'ETL/ELT pipeline development & orchestration',
      'Data quality, testing, and monitoring',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI/ML & Predictive Analytics',
    icon: 'brain',
    summary:
      'Forecasting and machine learning models that plug directly into your business decisions.',
    details: [
      'Demand & revenue forecasting models',
      'Customer churn & lifetime value prediction',
      'Production-ready ML pipelines, not just notebooks',
    ],
  },
  {
    id: 'data-strategy',
    title: 'Data Strategy & Advisory',
    icon: 'compass',
    summary:
      'Fractional data leadership to set the roadmap before you hire a full-time team.',
    details: [
      'Data maturity audits & roadmaps',
      'Tool & vendor selection (build vs. buy)',
      'Fractional Head of Data / advisory retainer',
    ],
  },
]

export const stats = [
  { label: 'Years of experience', value: '10+' },
  { label: 'Projects delivered', value: '40+' },
  { label: 'Industries served', value: '12+' },
  { label: 'Avg. client satisfaction', value: '98%' },
]

export const process = [
  {
    step: '01',
    title: 'Discover',
    description: 'A working session to understand your data, goals, and constraints.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'A clear, scoped plan — architecture, tools, timeline, and success metrics.',
  },
  {
    step: '03',
    title: 'Deliver',
    description: 'Iterative builds with regular check-ins, not a black box for months.',
  },
  {
    step: '04',
    title: 'Enable',
    description: 'Documentation and training so your team can own it going forward.',
  },
]

export const testimonials = [
  {
    quote:
      "DataForge rebuilt our reporting from scratch. What used to take two days every week now happens automatically before we wake up.",
    name: 'Sarah Chen',
    title: 'VP Operations, Northbridge Retail',
  },
  {
    quote:
      "They came in as a fractional data lead, gave us a real roadmap, and delivered against it. No fluff, no over-engineering.",
    name: 'Marcus Webb',
    title: 'CEO, Lumen Health Analytics',
  },
  {
    quote:
      'The forecasting model they built has been within 4% accuracy for two straight quarters. It changed how we plan inventory.',
    name: 'Priya Nair',
    title: 'Head of Supply Chain, Fenwick Goods',
  },
]

export const caseStudies = [
  {
    id: 'retail-reporting',
    title: 'Automating weekly reporting for a multi-location retailer',
    industry: 'Retail',
    challenge:
      'Manual spreadsheet reporting across 18 store locations took two full days each week and was error-prone.',
    solution:
      'Built a centralized warehouse with automated ETL from POS systems and a live executive dashboard.',
    result: '16 hours/week saved, same-day visibility into sales and inventory across all locations.',
  },
  {
    id: 'churn-model',
    title: 'Predicting customer churn for a subscription health platform',
    industry: 'Health Tech',
    challenge:
      'Rising churn with no early-warning signal for the customer success team to act on.',
    solution:
      'Developed a churn-risk scoring model integrated directly into the CRM with weekly refresh.',
    result: '23% reduction in churn within two quarters after proactive outreach began.',
  },
  {
    id: 'demand-forecasting',
    title: 'Demand forecasting for a consumer goods supply chain',
    industry: 'Consumer Goods',
    challenge:
      'Frequent stockouts and overstock due to forecasting done manually in spreadsheets.',
    solution:
      'Built a statistical + ML ensemble forecasting pipeline feeding directly into procurement planning.',
    result: 'Forecast error cut by more than half; inventory holding costs down 18%.',
  },
]

export const faqs = [
  {
    question: 'What size companies do you typically work with?',
    answer:
      'Most clients are small to mid-size businesses (10–500 employees) who have real data but lack the in-house team to make full use of it. I also work with startups that need a fractional data lead before hiring their first data hire.',
  },
  {
    question: 'Do you work on a project basis or retainer?',
    answer:
      'Both. Well-scoped projects (a dashboard, a pipeline, a model) are typically fixed-scope engagements. Ongoing needs — ownership of reporting, ML models in production, or fractional data leadership — are handled on a monthly retainer.',
  },
  {
    question: 'What tools and platforms do you work with?',
    answer:
      'Common stack: Snowflake, BigQuery, Redshift, dbt, Airflow, Power BI, Tableau, Looker, Python, SQL, and standard ML frameworks (scikit-learn, XGBoost, PyTorch). I match tooling to what makes sense for your existing stack rather than forcing a new one.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'Most engagements start with a free 30-minute discovery call, followed by a scoped proposal within a few business days. Actual project start depends on current capacity — reach out and I will give you a specific timeline.',
  },
  {
    question: "What if we don't have clean data yet?",
    answer:
      "That's normal and part of the job. Most engagements start with a short data audit to understand what exists, what's usable, and what needs to be fixed before building on top of it.",
  },
]
