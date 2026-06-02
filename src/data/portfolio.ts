import type { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  name: 'Harsh Malakar',
  role: 'Data Analyst',
  email: 'harsh.malakar822@gmail.com',
  phone: '+91 9165072008',
  location: 'Indore, Madhya Pradesh, India',
  linkedin: 'https://www.linkedin.com/in/harsh-malakar-09a349276/',
  github: '#',
  resume: 'https://drive.google.com/file/d/1YEf3P6Eh1jVKa7HMLsn4x6iVSKrDgLDk/view?usp=drivesdk',
  skills: [
    { name: 'Excel', proficiency: 90 },
    { name: 'SQL/MySQL', proficiency: 85 },
    { name: 'Power BI', proficiency: 85 },
    { name: 'Python', proficiency: 75, tags: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
  ],
  projects: [
    {
      title: 'Netflix Dashboard',
      tools: 'Power BI',
      description: "Interactive Power BI dashboard analyzing Netflix's entire content library.",
      insight: 'Over 36% of Netflix content is Drama — and the USA alone contributes nearly 3x more content than any other country.',
      tags: ['Power BI', 'Data Visualization', 'DAX', 'KPI Dashboard'],
    },
    {
      title: 'Hospital Management',
      tools: 'SQL + Power BI',
      description: 'Dual dashboard system — one for Doctors, one for Patients.',
      insight: 'Cardiology department handles 28% of all appointments but generates 41% of total hospital revenue — a critical insight for resource allocation.',
      tags: ['SQL', 'Power BI', 'MySQL', 'Healthcare Analytics'],
    },
    {
      title: 'Online Education Analytics',
      tools: 'Python + Power BI',
      description: 'Analytics dashboard for an online education platform.',
      insight: 'Python & Data Science courses account for 52% of total revenue despite being only 18% of total course catalog — a clear signal for platform investment.',
      tags: ['Python', 'Pandas', 'Seaborn', 'Power BI', 'EdTech Analytics'],
    }
  ],
  experience: [
    {
      role: 'Data Analyst',
      company: 'Coding Ninjas',
      period: 'Apr 2025–Present',
      location: 'Indore'
    },
    {
      role: 'Excel Specialist',
      company: 'Paras Enterprises',
      period: 'Oct 2024–Mar 2025',
      location: 'Indore'
    }
  ],
  education: [
    {
      degree: 'MCA Data Analysis',
      institution: 'IPS Academy',
      year: '2024',
      location: 'Indore'
    },
    {
      degree: 'BSc Computer Science',
      institution: 'DAVV',
      period: '2019–2022',
      location: 'Indore, Madhya Pradesh'
    }
  ]
};
