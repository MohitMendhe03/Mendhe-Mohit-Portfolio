export type SkillCategory = {
  title: string;
  color: string;
  items: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Data Analytics",
    color: "accent",
    items: [
      "Data Analysis",
      "Data Cleaning",
      "Data Visualization",
      "KPI Analysis",
      "Business Intelligence",
      "Sales Analytics",
      "Marketing Analytics",
    ],
  },
  {
    title: "Technical Skills",
    color: "purple",
    items: [
      "Microsoft Excel – Advanced",
      "Power BI",
      "DAX",
      "SQL",
      "Python",
      "CRM Systems",
      "MIS Reporting",
    ],
  },
  {
    title: "Business Skills",
    color: "slate",
    items: [
      "Business Analysis",
      "Sales Forecasting",
      "Revenue Tracking",
      "Market Research",
      "Customer Insights",
      "Performance Analysis",
      "Business Development",
    ],
  },
];
