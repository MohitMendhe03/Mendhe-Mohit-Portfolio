export type Education = {
  id: number;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  subjects: string[];
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "MBA – Master of Business Administration",
    institution: "National School of Business",
    location: "Bengaluru, India",
    duration: "August 2022 – September 2024",
    subjects: [
      "Sales & Marketing",
      "Business Management",
      "Operations Management",
      "Marketing Analytics",
      "Business Research",
    ],
  },
  {
    id: 2,
    degree: "Bachelor of Engineering – Mechanical Engineering",
    institution: "Government Engineering College, Dahod",
    location: "Dahod, Gujarat",
    duration: "2019 – 2022",
    subjects: [
      "Quantitative Analysis",
      "Engineering Fundamentals",
      "Process Optimization",
      "Technical Problem Solving",
    ],
  },
];

export const CERTIFICATIONS = [
  { name: "Power BI", issuer: "Microsoft" },
  { name: "Power BI DAX", issuer: "Microsoft" },
  { name: "Introduction to SQL", issuer: "Kaggle" },
  { name: "Python", issuer: "Kaggle" },
  { name: "Data Analyst Career Path", issuer: "Microsoft Learn" },
  { name: "Fundamentals of Digital Marketing", issuer: "Google Digital Garage" },
];

export const ACHIEVEMENTS = [
  {
    title: "Marketing Fest Quiz Competition",
    date: "January 2023",
    badge: "Winner",
  },
  {
    title: "Recycle Mania, Marketing Fest",
    date: "January 2023",
    badge: "Winner",
  },
];
