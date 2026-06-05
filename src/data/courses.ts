import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    path: '/data-analyst',
    duration: '4 Months',
    fees: {
      full: 25000,
      emi: 3500,
    },
    syllabus: [
      'Data Analytics Lifecycle & Business Understanding',
      'Advanced Excel: Pivot Tables, VLOOKUP, Power Query',
      'Structured Query Language (SQL) for Databases',
      'Python Programming: Pandas, NumPy, Matplotlib',
      'Data Visualization with Microsoft Power BI & Tableau',
      'Statistical Analysis & Exploratory Data Analysis (EDA)',
      'Capstone Projects: Real World Business Case Studies',
      'Resume Review & Mock Interviews with Counselors'
    ],
    overview: 'Launch your data career. This specialized curriculum is built around practical, hands-on, case-oriented instruction. You will transform messy datasets into interactive business intelligences dashboards using leading SQL, Python and Power BI tools.',
    benefits: [
      '100% Practical and Project-Driven Classroom Environment',
      'Direct Industry Mentoring with Active Senior Statisticians',
      'Official Software Licensing (Power BI Desktop, SQL Server Express)',
      '3 Dedicated Capstone Portfolio Pieces to Impress Recruiters',
      'Guaranteed Interview Drives at Delhi-NCR Business Hubs'
    ],
    trainer: {
      name: 'Aditya Mathur',
      role: 'Senior Analytics Manager at Delhi-Tech Solutions',
      bio: 'Aditya is a master data storyteller with 10+ years of analytics consulting experience. He has coached over 500 successful professionals transitions from non-technical fields.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&h=256&fit=crop'
    },
    faq: [
      {
        q: 'Do I need a mathematical background for the Data Analyst course?',
        a: 'No. While basic arithmetic helps, our program is structured from the ground up, teaching fundamental SQL concepts and statistical tools from scratch.'
      },
      {
        q: 'What companies recruit Data Analysts from F-Tech?',
        a: 'Our student portfolio is regularly shared with top consulting firms, tech conglomerates, e-commerce giants, and digital agencies across Delhi, Gurgaon, and Noida.'
      },
      {
        q: 'Is power BI or Tableau covered?',
        a: 'We cover both in-depth, so you graduate with proficiency in any BI environment your future employer utilizes.'
      }
    ]
  },
  {
    id: 'data-science-ai',
    title: 'Data Science with AI',
    path: '/data-science-ai',
    duration: '6 Months',
    fees: {
      full: 45000,
      emi: 5500,
    },
    syllabus: [
      'Python Foundations & Advanced Mathematical Scripting',
      'Advanced EDA, Linear & Logistic Regression Analytics',
      'Supervised & Unsupervised Machine Learning Frameworks',
      'Deep Learning Foundations & Neural Networks with Keras',
      'Generative AI: LLMs, Prompt Engineering, @google/genai SDK',
      'MLOps: Deploying Machine Learning Models via FastAPI',
      'Natural Language Processing (NLP) & Computer Vision',
      'Final Industry Graduation Capstone AI Application'
    ],
    overview: 'The future is intelligence. Dive deep into predictive models, machine learning algorithms, and next-generation artificial intelligence configurations. This masterclass prepares you for high-paying AI engineering roles.',
    benefits: [
      'In-Depth Coverage of Generative AI, LLMs, and System Prompting',
      'Extensive Practice with Cloud Server Model Deployment Tools',
      'Complete Placement Portal with Resume Building Workshops',
      'Over 15+ Machine Learning Assignments with Feedback',
      'Industry-Standard High-Performance GPU Virtual Lab Services'
    ],
    trainer: {
      name: 'Dr. Shruti Sharma',
      role: 'AI Research Scientist & Ex-DRDO AI Fellow',
      bio: 'Dr. Shruti has published 20+ international peer-reviewed papers on computer vision and neural networking. She is passionate about training the next generation of AI innovators.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&h=256&fit=crop'
    },
    faq: [
      {
        q: 'What are the career prospects after this AI course?',
        a: 'Graduates commonly secure roles as Junior Machine Learning Engineers, Data Scientists, Prompt Engineers, or Advanced Analytics Engineers.'
      },
      {
        q: 'Do you offer a self-placed option?',
        a: 'Our course is a collaborative cohort blended classroom course. We provide flexible batch timings for working professionals on weekends.'
      },
      {
        q: 'How are GPUs provided for deep learning?',
        a: 'We give all enrolled students hosted virtual GPU cloud systems during model-training modules, at zero additional cost.'
      }
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    path: '/digital-marketing',
    duration: '3 Months',
    fees: {
      full: 18000,
      emi: 2500,
    },
    syllabus: [
      'Introduction to Marketing Principles & Brand Foundations',
      'Search Engine Optimization (SEO) On-Page, Off-Page & Technical',
      'Social Media Ads Mastery: Facebook, Instagram, LinkedIn campaigns',
      'Search Engine Marketing (SEM): Google Search, Display, Shopping Ads',
      'Analytics, Google Tag Manager & Performance Audits',
      'Copywriting, AI Writing Automation (ChatGPT) & Lead Magnets',
      'Email Marketing Automation: ActiveCampaign & Mailchimp setups',
      'Client Prospecting Strategy & Freelancing Contracts'
    ],
    overview: 'Transform into a growth engineer. Grow businesses exponentially by designing expert PPC funnels, SEO rankings, and viral social strategies. Includes budget management workshops and direct brand campaigns.',
    benefits: [
      'Manage Live Facebook and Google Ad Accounts with Real Budgets',
      'Master 25+ Industry Marketing tools (SEMrush, Canva, Mailchimp)',
      'Become Dual Certified: Google Analytics & F-Tech Accredited',
      'Dynamic Lead Gen Funnel Creation workshops included',
      'Comprehensive freelancing consulting guide and blueprint'
    ],
    trainer: {
      name: 'Rajesh Malhotra',
      role: 'Founder of GrowthGurus Digital Agency, New Delhi',
      bio: 'Rajesh has managed over ₹10 Crores in digital advertising spend for major Indian retail brands. He brings raw, unfiltered, performance marketing strategies directly into F-Tech.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop'
    },
    faq: [
      {
        q: 'Are live ad budget campaigns included?',
        a: 'Yes, we allocate direct micro-budgets during the course so students experience setting up live bids, custom audiences, and target tracking.'
      },
      {
        q: 'Can I start my own marketing agency after this?',
        a: 'Our Module 8 extensively outlines CRM, client acquisition scripts, invoicing templates, and SEO proposal outlines to launch your agency.'
      },
      {
        q: 'What certifications do I receive?',
        a: 'You get F-Tech Professional Credentials, plus you are guided to crack Google Ads Search, Display, and Video certificates.'
      }
    ]
  },
  {
    id: 'web-designing',
    title: 'Web Designing',
    path: '/web-designing',
    duration: '4 Months',
    fees: {
      full: 20000,
      emi: 3000,
    },
    syllabus: [
      'UI/UX Foundations: Designing beautiful mockups in Figma',
      'HTML5 Validation Structures & Semantic markup layouts',
      'CSS3 Styling, Flexbox, CSS Grid & Responsive Typography',
      'Tailwind CSS: Rapid UI Styling, animations, and modern components',
      'JavaScript Foundations: Dynamic interaction and event listeners',
      'Interactive Git with GitHub: Version control workflows',
      'WordPress CMS and Elementor: Building functional client portals',
      'Site Launch, Vercel deployment, domains, and HTTPS setups'
    ],
    overview: 'Design high-converting, visually stunning web experiences. From sketch pad to Figma canvas, and from responsive code to published cloud server, you will control the full web visual delivery ecosystem.',
    benefits: [
      'Master UI design with Figma before turning elements into code',
      'Understand how to build responsive grids for phones, tablets & desktops',
      'Vibrant project-based learning with over 8 complete landing pages',
      'Get licensed Elementor Pro access for agency builder exercises',
      'Direct placement links with growing web development firm networks'
    ],
    trainer: {
      name: 'Sameer Sen',
      role: 'Senior UI/Visual Architect with 8+ Years Experience',
      bio: 'Sameer is a pixel-perfectionist designer. He has spent the last decade building consumer interfaces for tech firms. He teaches CSS structures like poetry.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop'
    },
    faq: [
      {
        q: 'Is JavaScript included in Web Designing?',
        a: 'Yes! We cover foundational interactive JS (sliders, tabs, modals, scroll interactions) so your static styles come to life beautifully.'
      },
      {
        q: 'What is the difference between Web Designing and Web Development?',
        a: 'Web Designing focuses on graphic UI/UX alignment, layouts, typography, CSS, CMS, and frontend user delight, while development ventures deep into servers, APIs, and databases.'
      },
      {
        q: 'Do you teach SEO optimization for websites?',
        a: 'Critical SEO elements such as semantic headers, clean loading layouts, alt elements, fast file configurations, and responsive checks are fully covered.'
      }
    ]
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    path: '/graphic-designing',
    duration: '3 Months',
    fees: {
      full: 15000,
      emi: 2000,
    },
    syllabus: [
      'Principles of Graphic Design, Grid Systems, Color Theory',
      'Adobe Photoshop: Image Manipulation, Retouching & Composites',
      'Adobe Illustrator: Vector Illustration, Logo Design & Branding',
      'Typography Selection, Layout hierarchies & Editorial guides',
      'Adobe InDesign: Multi-page newsletters, brochures, print guidelines',
      'Social Media Creatives, Youtube Thumbnails & Visual Marketing assets',
      'Portfolio building on Behance, Dribbble & Client outreach strategy',
      'Final Branding Strategy Graduation Capstone Project'
    ],
    overview: 'Unlock your visual voice. Master Photoshop, Illustrator, and InDesign to build commercial brand guidelines, advertising assets, typography, and vector portfolios that get you hired.',
    benefits: [
      'Learn standard graphic tools from verified certified mentors',
      'Develop a highly competitive and original commercial Behance portfolio',
      'Receive pre-configured templates, grid overlays, and design assets',
      'Classroom feedback directly reviewable via digital project trackers',
      'Connections with printing houses and ad agencies in Kamla Nagar Delhi'
    ],
    trainer: {
      name: 'Pooja Rawat',
      role: 'Chief Brand Consultant at Delhi Design Labs',
      bio: 'Pooja has custom branded over 40 startup ventures in Delhi. She is known for visual experimentation and helping students create designs that immediately arrest attention.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop'
    },
    faq: [
      {
        q: 'Do I need drawing/sketching skills for this course?',
        a: 'No. While sketching is nice, modern commercial design relies heavily on computer layout, vector curves, typography, and composition-which we teach explicitly.'
      },
      {
        q: 'What software will I master?',
        a: 'You will master the industry-standard trio: Adobe Photoshop (for raster editing), Adobe Illustrator (for vector creation), and Adobe InDesign (for page layouts).'
      },
      {
        q: 'Is there a focus on portfolio creations?',
        a: 'Absolutely. A graphic designer:s portfolio is their resume. You will walk out with 6 highly polished visual branding assets published on Behance.'
      }
    ]
  }
];
