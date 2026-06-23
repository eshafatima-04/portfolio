import { Project, SkillCategory, ProcessStep, Testimonial, ExperienceItem } from './types';

// Import local images as assets so Vite bundles and resolves them correctly in production
import avatarImg from './assets/images/fatima_avatar_1782233360216.jpg';
import ecommerceImg from './assets/images/ecommerce_mockup_1782233386137.jpg';
import bankingImg from './assets/images/banking_mockup_1782233410810.jpg';
import healthcareImg from './assets/images/healthcare_mockup_1782233432897.jpg';
import travelImg from './assets/images/travel_mockup_1782233458132.jpg';

export const PERSONAL_INFO = {
  name: 'Fatima',
  role: 'UI/UX Designer',
  headline: "Hi, I'm Fatima — UI/UX Designer Creating Meaningful Digital Experiences",
  subheadline: 'I design intuitive, user-centered interfaces that transform complex problems into simple and engaging experiences.',
  avatarUrl: avatarImg,
  about: 'I am a passionate UI/UX Designer specializing in user research, wireframing, prototyping, interaction design, and design systems. My goal is to create seamless digital experiences that balance user needs with business objectives. I focus on usability, accessibility, and modern design principles to build products people love to use.',
  experienceYears: '1+ Years',
  location: 'Lahore, Pakistan (Available Worldwide)',
  availability: 'Open to Freelance & Full-time Opportunities',
  email: 'f0964129@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fatima-abdul-rauf',
  behance: 'https://behance.net/fatimadesign',
  dribbble: 'https://dribbble.com/fatimadesign',
  instagram: 'https://instagram.com/fatimadesign.ux'
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'UI Design',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Design Systems', 'Visual Design', 'Responsive Design']
  },
  {
    title: 'UX Design',
    skills: ['User Research', 'User Flows', 'Wireframing', 'Prototyping', 'Information Architecture', 'Usability Testing']
  },
  {
    title: 'Tools & Platforms',
    skills: ['Figma', 'Adobe Creative Suite', 'Miro', 'Notion', 'Jira', 'Framer']
  }
];

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Research',
    iconName: 'Search',
    explanation: 'I begin by listening to stakeholders and conducting extensive user research, competitor analysis, and audience surveys to understand the core pain points.'
  },
  {
    stepNumber: '02',
    title: 'Define',
    iconName: 'Target',
    explanation: 'I synthesize research insights to define user personas, map user journeys, outline product requirements, and pinpoint clear business objectives.'
  },
  {
    stepNumber: '03',
    title: 'Ideate',
    iconName: 'Lightbulb',
    explanation: 'I explore creative solutions by sketching paper mockups, constructing user flows, and detailing information architecture to discover the optimal path.'
  },
  {
    stepNumber: '04',
    title: 'Design',
    iconName: 'PenTool',
    explanation: 'I translate wireframes into beautiful, accessible high-fidelity layouts, building responsive grids and a cohesive design system for scalability.'
  },
  {
    stepNumber: '05',
    title: 'Test & Improve',
    iconName: 'CheckCircle',
    explanation: 'I build interactive prototypes to run usability testing sessions with real users, gather actionable feedback, and refine the experience iteratively.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Fatima transformed our product experience with thoughtful UX decisions and beautiful interfaces.",
    author: "Sarah Jenkins",
    role: "VP of Product",
    company: "Apex Retail Solutions",
    avatarUrl: "https://picsum.photos/seed/sarah/150/150"
  },
  {
    quote: "Professional, creative, and highly detail-oriented. Working with Fatima was a fantastic experience.",
    author: "David Chen",
    role: "Co-Founder & CEO",
    company: "Velo Fintech Group",
    avatarUrl: "https://picsum.photos/seed/david/150/150"
  },
  {
    quote: "Her design process helped us improve both user satisfaction and business results.",
    author: "Elena Rostova",
    role: "Director of Product Growth",
    company: "CareSync Health",
    avatarUrl: "https://picsum.photos/seed/elena/150/150"
  }
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    role: 'UI/UX Designer',
    company: 'PixelPerfect Labs',
    period: '2026 – Present',
    responsibilities: [
      'User research & persona development',
      'Wireframing, high-fidelity UI design, and prototyping',
      'Creating and scaling the enterprise Design System',
      'Collaborating closely with development and product squads'
    ]
  },
  {
    role: 'Remote UI/UX Designer',
    company: 'Freelance',
    period: '2025',
    responsibilities: [
      'User journey mapping & usability testing',
      'Designing intuitive mobile and web user interfaces',
      'Delivering interactive clickable prototypes to clients',
      'Conducting competitive analysis and user interface audits'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce-mobile-app',
    title: 'E-Commerce Mobile App',
    role: 'UI/UX Designer',
    category: 'Mobile',
    description: 'Designed a modern e-commerce mobile application focused on improving product discovery and increasing conversion rates.',
    imageUrl: ecommerceImg,
    duration: '4 Months (2026)',
    client: 'ShopSwift Retail Co.',
    responsibilities: [
      'User Research',
      'Wireframing',
      'High-Fidelity UI Design',
      'Interactive Prototyping'
    ],
    outcome: [
      'Improved user navigation.',
      'Increased user engagement.',
      'Simplified checkout experience.'
    ],
    challenge: 'The existing retail mobile application suffered from high shopping cart abandonment (approx. 68%) and negative reviews regarding cluttered menu systems. Users felt overwhelmed by long loading filters and an unintuitive multi-step billing form, leading to lost sales during peak holiday seasons.',
    process: [
      {
        step: '1. User Interviews & Persona Mapping',
        details: 'Interviewed 12 frequent online shoppers to identify core frustrations. Defined 2 critical target user personas emphasizing distraction-free checkouts and smart product recommendations.'
      },
      {
        step: '2. Wireframing & Task Flows',
        details: 'Re-architected the main nav from 7 items to a clean 4-tab bar structure (Shop, Search, Cart, Profile). Simplified the checkout tunnel from 5 screens into a single-page accordion form.'
      },
      {
        step: '3. Visual Design System',
        details: 'Created an accessible color system featuring high-contrast text and warm neutral primary backgrounds, with beautiful minimalist card grids displaying product imagery.'
      },
      {
        step: '4. Testing & Validation',
        details: 'Created interactive Framer and Figma prototypes. Observed 8 users navigate the checkout, achieving 100% success rate under 45 seconds.'
      }
    ],
    results: 'Following the launch of the updated UI/UX, the checkout completion rate rose by 34%, user session duration increased by an average of 2 minutes, and App Store ratings improved from 3.2 to 4.7 stars.'
  },
  {
    id: 'banking-dashboard',
    title: 'Banking Dashboard',
    role: 'Product Designer',
    category: 'Dashboard',
    description: 'Created a responsive financial dashboard that helps users manage accounts, track spending, and monitor transactions.',
    imageUrl: bankingImg,
    duration: '6 Months (2025)',
    client: 'Velo Financial Group',
    responsibilities: [
      'UX Research',
      'Dashboard Design',
      'Data Visualization',
      'Design System Creation'
    ],
    outcome: [
      'Better usability.',
      'Improved financial insights.',
      'Enhanced user satisfaction.'
    ],
    challenge: 'Retail bank users struggled to comprehend their monthly transaction categorization. The old banking platform lacked high-level visualization tools, displaying text-only tables that forced users to export CSV files to external spreadsheets just to budget basic expenses.',
    process: [
      {
        step: '1. Quantitative Surveys',
        details: 'Analyzed survey feedback from 250 active platform users. Found that 82% wanted a visual summary of where their funds go, and 70% were nervous about transaction security.'
      },
      {
        step: '2. Information Architecture & Cards',
        details: 'Designed a "Bento-style" grid structure of dynamic modular widgets. Users can rearrange cards (Credit Balance, Income Flow, Budget Tracker, Quick Transfer) based on daily priorities.'
      },
      {
        step: '3. Responsive UI Mockups',
        details: 'Engineered an extensive dashboard design system with interactive dark mode and custom high-contrast green/blue graphs that are highly legible on both widescreen displays and smartphones.'
      }
    ],
    results: 'The newly introduced interactive visual charts reduced support tickets related to transaction categorization by 45% and improved overall customer NPS (Net Promoter Score) by +28 points.'
  },
  {
    id: 'healthcare-appointment-app',
    title: 'Healthcare Appointment App',
    role: 'UI/UX Designer',
    category: 'Mobile',
    description: 'Designed an appointment booking platform that allows patients to schedule consultations with healthcare professionals.',
    imageUrl: healthcareImg,
    duration: '3 Months (2025)',
    client: 'CareSync Medical Inc.',
    responsibilities: [
      'User Journey Mapping',
      'Wireframing',
      'Mobile UI Design',
      'Prototyping'
    ],
    outcome: [
      'Reduced booking friction.',
      'Improved accessibility.',
      'Better user retention.'
    ],
    challenge: 'Booking a specialist required an average of 9 separate taps, which was particularly difficult for elderly patients or individuals with low digital literacy. Drop-offs occurred primarily during the doctor availability calendar selection, as timetables were presented as dense text tables.',
    process: [
      {
        step: '1. Accessibility Audits',
        details: 'Audited contrast levels and text sizes to ensure conformance to WCAG 2.1 AA criteria. Prioritized tap targets with minimum sizes of 48px to prevent double-click errors.'
      },
      {
        step: '2. Task Flow Optimization',
        details: 'Designed a smart matching wizard that guides patients to appropriate professionals based on symptoms, insurance network, and availability in just 3 simple taps.'
      },
      {
        step: '3. Interactive High-Fi Testing',
        details: 'Built complete voice and touch responsive prototypes in Figma to check navigation smoothness, simulating slow internet connections to ensure load-state loaders keep the user informed.'
      }
    ],
    results: 'Appointment scheduling speed increased by 60%, booking completion rates rose by 42%, and care coordinators reported a notable drop in phone support call volumes.'
  },
  {
    id: 'travel-booking-platform',
    title: 'Travel Booking Platform',
    role: 'UX Designer',
    category: 'Web',
    description: 'Designed a user-friendly travel booking experience for flights, hotels, and vacation packages.',
    imageUrl: travelImg,
    duration: '5 Months (2025)',
    client: 'TerraTour Journeys',
    responsibilities: [
      'Research',
      'User Flow Design',
      'Interface Design',
      'User Testing'
    ],
    outcome: [
      'Faster booking process.',
      'Increased conversions.',
      'Improved customer experience.'
    ],
    challenge: 'The client noticed a major user drop-off whenever users attempted to bundle flight tickets with hotel packages. The interface lacked comparison matrices, resulting in users leaving the site to compare pricing elsewhere.',
    process: [
      {
        step: '1. Competitive Benchmarking',
        details: 'Reviewed top travel aggregates. Discovered that transparent pricing structures and clean visual package details were key drivers of customer confidence.'
      },
      {
        step: '2. Multi-Level Filtering Cards',
        details: 'Created an intelligent comparison matrix allowing users to dynamically add/remove flights and hotels on a single side-by-side screen, keeping totals instantly transparent.'
      },
      {
        step: '3. Immersive Micro-Animations',
        details: 'Polished micro-interactions including sliding package selections, card hover cards, and seamless loaders to reduce perceived load time during travel partner pricing fetches.'
      }
    ],
    results: 'Package booking rates grew by 22%, the overall checkout duration fell by 30%, and the portal experienced a 15% increase in repeat customer reservations within 90 days.'
  }
];
