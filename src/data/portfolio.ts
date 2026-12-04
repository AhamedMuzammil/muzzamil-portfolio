/**

 * Approved, verified portfolio content for Ahamed Muzammil S.
 * Presentation components read from this file only — do not add unverified
 * claims, links, metrics, or credentials here.
 */

import moonDecor from '../assets/decor/moon.webp';
import objectDecor from '../assets/decor/object.webp';
import legoDecor from '../assets/decor/lego.webp';
import groupDecor from '../assets/decor/group.webp';

export const profile = {
  fullName: 'Ahamed Muzammil S',
  shortName: 'Muzammil',
  title: 'Entry-Level AWS Cloud Engineer',
  location: 'Tirunelveli, India',
  email: 'ahamedmuzammil417@gmail.com',
  phoneDisplay: '+91 9159337350',
  phoneHref: 'tel:+919159337350',
  emailHref: 'mailto:ahamedmuzammil417@gmail.com',
  tagline: 'Building cloud solutions with AWS, automation, and a problem-solving mindset.',
  about:
    'BCA graduate with foundational knowledge of AWS, Linux, networking, and Python. Completed an AWS Serverless File Processing project using Amazon S3, AWS Lambda, IAM, and CloudWatch. A quick learner with an adaptable mindset and problem-solving skills, seeking an entry-level AWS Cloud Engineer role to apply existing knowledge and grow professionally.',
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export type Expertise = { number: string; name: string; description: string };

export const expertise: Expertise[] = [
  {
    number: '01',
    name: 'AWS Cloud Services',
    description:
      'Foundational knowledge of Amazon EC2, S3, IAM, VPC, Lambda, RDS, CloudWatch, Elastic Load Balancing, and Auto Scaling.',
  },
  {
    number: '02',
    name: 'Serverless Computing',
    description:
      'Understanding of event-driven file processing using Amazon S3, AWS Lambda, IAM permissions, and CloudWatch Logs, demonstrated through a serverless file-processing project.',
  },
  {
    number: '03',
    name: 'Linux & Networking',
    description: 'Foundational knowledge of Linux, IP addressing, DNS, subnets, and load balancing.',
  },
  {
    number: '04',
    name: 'Programming & Web Technologies',
    description: 'Basic knowledge of Python and JavaScript, with experience using HTML and CSS.',
  },
  {
    number: '05',
    name: 'AI & Data Processing',
    description:
      'Experience building a Python-based Streamlit application for medical case-study prediction using machine-learning techniques, Pandas, and NumPy. Familiar with AI-powered quiz generation and document-based question generation.',
  },
];

export type ProjectVisual = 'serverless' | 'quiz';

export type Project = {
  number: string;
  name: string;
  category: string;
  focus: string;
  technologies: string[];
  description: string;
  features: string[];
  visual: ProjectVisual;
  /** Only set when a verified, public URL exists. None are verified yet. */
  liveUrl?: string;
  sourceUrl?: string;
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'AWS Serverless File Processing System',
    category: 'Cloud Computing | AWS',
    focus: 'Event-Driven',
    technologies: ['Amazon S3', 'AWS Lambda', 'IAM', 'Amazon CloudWatch'],
    description:
      'Implemented an event-driven serverless file-processing workflow in which uploading a file to Amazon S3 triggers an AWS Lambda function. Configured IAM execution roles and permissions for resource access and used CloudWatch Logs to monitor function executions, inspect file-processing details, and identify potential errors.',
    features: [
      'S3-triggered Lambda execution.',
      'IAM execution roles and resource permissions.',
      'CloudWatch logging and execution monitoring.',
      'Serverless, event-driven architecture.',
    ],
    visual: 'serverless',
  },
  {
    number: '02',
    name: 'AI-Based Quiz Application',
    category: 'Artificial Intelligence | Web Development',
    focus: 'RAG · NLP',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit', 'Google Gemini 2.5 Flash'],
    description:
      'Developed an AI-powered quiz application that generates context-based questions from PDF files and text documents. Used retrieval-augmented generation (RAG) and natural language processing (NLP) to retrieve relevant content and identify key concepts. Implemented automated answer evaluation, instant feedback, performance analytics, and adaptive quizzes based on student performance.',
    features: [
      'PDF and text-document-based question generation.',
      'RAG and NLP for contextual question generation.',
      'Automated answer evaluation and instant feedback.',
      'Student performance analytics and adaptive quizzes.',
    ],
    visual: 'quiz',
  },
];

export const internship = {
  role: 'Machine Learning Intern — Medical Case Study Prediction',
  organization: 'Veritas Finance Pvt. Ltd.',
  location: 'Tirunelveli, Tamil Nadu',
  date: 'February 2025',
  description:
    'Developed a Python-based Streamlit application to analyze patient health data and predict possible medical conditions. Applied machine-learning techniques to patient health parameters and used Pandas and NumPy for data processing and analysis. Implemented CSV dataset uploads and interactive prediction results for healthcare data analysis.',
  tools: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Machine Learning'],
} as const;

export type Education = {
  qualification: string;
  short: string;
  institution: string;
  university?: string;
  duration: string;
  result?: string;
};

export const education: Education[] = [
  {
    qualification: 'Bachelor of Computer Applications',
    short: 'BCA',
    institution: 'Sadakathullah Appa College',
    university: 'Manonmaniam Sundaranar University',
    duration: '2023–2026',
    result: 'Last Semester CGPA: 8.88',
  },
  {
    qualification: 'Higher Secondary Certificate',
    short: 'HSC',
    institution: 'Government Boys Higher Secondary School, Eruvadi',
    duration: '2022–2023',
    result: 'Final Percentage: 68.83%',
  },
  {
    qualification: 'Secondary School Leaving Certificate',
    short: 'SSLC',
    institution: 'Al-Hudha Matriculation Higher Secondary School, Eruvadi',
    duration: '2020–2021',
  },
];

export type Certification = { title: string; issuer: string; date: string };

export const certifications: Certification[] = [
  { title: 'The Complete Python Masterclass: Learn Python', issuer: 'Udemy', date: 'November 2025' },
  { title: 'MongoDB Basics for Students', issuer: 'MongoDB', date: 'June 2025' },
  { title: 'The Best ChatGPT & AI Course: Make Money With AI', issuer: 'Udemy', date: 'June 2026' },
];

/** Decorative 3D ornaments recreated from the template design, bundled locally (not Ahamed's work). */
export const decorAssets = {
  moon: moonDecor,
  object: objectDecor,
  lego: legoDecor,
  group: groupDecor,
};
