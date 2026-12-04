/**
 * Technology showcase + skill-visual data.
 * Only technologies that appear in Ahamed's approved portfolio data are listed.
 * Appearing here does NOT imply advanced proficiency.
 */

// Official AWS Architecture Icons (via the MIT-licensed `aws-icons` package)
import awsEC2 from '../assets/logos/aws-AmazonEC2.svg';
import awsS3 from '../assets/logos/aws-AmazonSimpleStorageService.svg';
import awsLambda from '../assets/logos/aws-AWSLambda.svg';
import awsIAM from '../assets/logos/aws-AWSIdentityandAccessManagement.svg';
import awsVPC from '../assets/logos/aws-AmazonVirtualPrivateCloud.svg';
import awsCloudWatch from '../assets/logos/aws-AmazonCloudWatch.svg';
import awsRDS from '../assets/logos/aws-AmazonRDS.svg';
import awsELB from '../assets/logos/aws-ElasticLoadBalancing.svg';
import awsAutoScaling from '../assets/logos/aws-AmazonEC2AutoScaling.svg';
import awsLogo from '../assets/logos/aws-logo-white.svg';

// Simple Icons brand marks (CC0) — brand-colour variants for dark tiles
import linux from '../assets/logos/si-linux.svg';
import python from '../assets/logos/si-python.svg';
import javascript from '../assets/logos/si-javascript.svg';
import html5 from '../assets/logos/si-html5.svg';
import css3 from '../assets/logos/si-css3.svg';
import react from '../assets/logos/si-react.svg';
import typescript from '../assets/logos/si-typescript.svg';
import firebase from '../assets/logos/si-firebase.svg';
import tailwind from '../assets/logos/si-tailwindcss.svg';

// Ink variants for chips on the white Skills section
import linuxInk from '../assets/logos/si-linux-ink.svg';
import pythonInk from '../assets/logos/si-python-ink.svg';
import javascriptInk from '../assets/logos/si-javascript-ink.svg';
import html5Ink from '../assets/logos/si-html5-ink.svg';
import css3Ink from '../assets/logos/si-css3-ink.svg';
import streamlitInk from '../assets/logos/si-streamlit-ink.svg';
import pandasInk from '../assets/logos/si-pandas-ink.svg';
import numpyInk from '../assets/logos/si-numpy-ink.svg';

// Generated, original 3D renders (illustrative — no brand marks)
import skillAws from '../assets/3d/skill-aws.webp';
import skillServerless from '../assets/3d/skill-serverless.webp';
import skillLinux from '../assets/3d/skill-linux.webp';
import skillCode from '../assets/3d/skill-code.webp';
import skillAi from '../assets/3d/skill-ai.webp';

export type BadgeStyle = 'aws-tile' | 'glyph' | 'wordmark' | 'custom-ai';

export type TechTile = {
  name: string;
  category: string;
  logo?: string;
  /** Brand colour used for the tile's light & extrusion tint. */
  color: string;
  badge: BadgeStyle;
};

export const cloudRow: TechTile[] = [
  { name: 'Amazon Web Services', category: 'Cloud Platform', logo: awsLogo, color: '#FF9900', badge: 'wordmark' },
  { name: 'Amazon EC2', category: 'Compute', logo: awsEC2, color: '#ED7100', badge: 'aws-tile' },
  { name: 'Amazon S3', category: 'Object Storage', logo: awsS3, color: '#7AA116', badge: 'aws-tile' },
  { name: 'AWS Lambda', category: 'Serverless Compute', logo: awsLambda, color: '#ED7100', badge: 'aws-tile' },
  { name: 'AWS IAM', category: 'Identity & Access', logo: awsIAM, color: '#DD344C', badge: 'aws-tile' },
  { name: 'Amazon VPC', category: 'Networking', logo: awsVPC, color: '#8C4FFF', badge: 'aws-tile' },
  { name: 'Amazon CloudWatch', category: 'Monitoring & Logs', logo: awsCloudWatch, color: '#E7157B', badge: 'aws-tile' },
  { name: 'Amazon RDS', category: 'Relational Database', logo: awsRDS, color: '#4D72F3', badge: 'aws-tile' },
  { name: 'Elastic Load Balancing', category: 'Traffic Distribution', logo: awsELB, color: '#8C4FFF', badge: 'aws-tile' },
  { name: 'Auto Scaling', category: 'Capacity Management', logo: awsAutoScaling, color: '#ED7100', badge: 'aws-tile' },
];

export const skillsRow: TechTile[] = [
  { name: 'Linux', category: 'Operating System', logo: linux, color: '#FCC624', badge: 'glyph' },
  { name: 'Python', category: 'Programming', logo: python, color: '#3776AB', badge: 'glyph' },
  { name: 'JavaScript', category: 'Programming', logo: javascript, color: '#F7DF1E', badge: 'glyph' },
  { name: 'HTML5', category: 'Markup', logo: html5, color: '#E34F26', badge: 'glyph' },
  { name: 'CSS3', category: 'Styling', logo: css3, color: '#1572B6', badge: 'glyph' },
  { name: 'React', category: 'UI Library', logo: react, color: '#61DAFB', badge: 'glyph' },
  { name: 'TypeScript', category: 'Programming', logo: typescript, color: '#3178C6', badge: 'glyph' },
  { name: 'Tailwind CSS', category: 'Styling', logo: tailwind, color: '#06B6D4', badge: 'glyph' },
  { name: 'Firebase', category: 'App Platform', logo: firebase, color: '#FFA000', badge: 'glyph' },
  { name: 'Machine Learning & AI', category: 'Data & AI', color: '#B600A8', badge: 'custom-ai' },
];

export type Chip = { label: string; icon?: string };

export type SkillVisual = {
  image: string;
  alt: string;
  accent: string;
  chips: Chip[];
};

/** Keyed by expertise number ("01"–"05") from portfolio.ts */
export const skillVisuals: Record<string, SkillVisual> = {
  '01': {
    image: skillAws,
    alt: 'Illustrative 3D render of a cloud connected to compute, storage, database and networking nodes',
    accent: '#7621B0',
    chips: [
      { label: 'EC2', icon: awsEC2 },
      { label: 'S3', icon: awsS3 },
      { label: 'IAM', icon: awsIAM },
      { label: 'VPC', icon: awsVPC },
      { label: 'Lambda', icon: awsLambda },
      { label: 'RDS', icon: awsRDS },
      { label: 'CloudWatch', icon: awsCloudWatch },
      { label: 'ELB', icon: awsELB },
      { label: 'Auto Scaling', icon: awsAutoScaling },
    ],
  },
  '02': {
    image: skillServerless,
    alt: 'Illustrative 3D render of a storage bucket triggering a compute module that feeds a monitoring gauge',
    accent: '#B600A8',
    chips: [
      { label: 'S3 Events', icon: awsS3 },
      { label: 'Lambda', icon: awsLambda },
      { label: 'IAM Roles', icon: awsIAM },
      { label: 'CloudWatch Logs', icon: awsCloudWatch },
    ],
  },
  '03': {
    image: skillLinux,
    alt: 'Illustrative 3D render of a terminal window surrounded by connected network nodes and a small penguin figurine',
    accent: '#1E7FA8',
    chips: [{ label: 'Linux', icon: linuxInk }, { label: 'IP Addressing' }, { label: 'DNS' }, { label: 'Subnets' }, { label: 'Load Balancing' }],
  },
  '04': {
    image: skillCode,
    alt: 'Illustrative 3D render of glass code brackets in front of floating code panels',
    accent: '#3178C6',
    chips: [
      { label: 'Python', icon: pythonInk },
      { label: 'JavaScript', icon: javascriptInk },
      { label: 'HTML', icon: html5Ink },
      { label: 'CSS', icon: css3Ink },
    ],
  },
  '05': {
    image: skillAi,
    alt: 'Illustrative 3D render of a glass neural-network sphere with documents and a small bar chart',
    accent: '#BE4C00',
    chips: [
      { label: 'Python', icon: pythonInk },
      { label: 'Streamlit', icon: streamlitInk },
      { label: 'Pandas', icon: pandasInk },
      { label: 'NumPy', icon: numpyInk },
      { label: 'Machine Learning' },
    ],
  },
};
