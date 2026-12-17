export type Experience = {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  description?: string;
  responsibilities: string[];
  highlight?: string;
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    company: "Rittal India Pvt. Ltd.",
    position: "Sales Engineer – Industrial Base Business",
    duration: "November 2024 – Present",
    location: "Rajkot, Gujarat",
    responsibilities: [
      "B2B technical sales and customer requirement analysis.",
      "Sales pipeline and opportunity management.",
      "Sales forecasting and reporting.",
      "Power BI and Excel-based performance analysis.",
      "Competitor and market analysis.",
      "Customer relationship management.",
      "Cross-functional coordination.",
    ],
    highlight: "Analytical aspects of the role emphasized through forecasting, reporting, and performance analysis.",
  },
  {
    id: 2,
    company: "Brad Realty",
    position: "Relationship Manager",
    duration: "August 2024 – November 2024",
    location: "Bengaluru",
    responsibilities: [
      "Customer requirement analysis.",
      "Lead qualification.",
      "Customer segmentation.",
      "Sales conversion tracking.",
      "Negotiation and customer relationship management.",
    ],
  },
  {
    id: 3,
    company: "Guardians EdTech",
    position: "Business Development Associate",
    duration: "June 2024 – August 2024",
    location: "Bengaluru",
    responsibilities: [
      "Lead generation.",
      "Market research.",
      "Customer needs analysis.",
      "Prospect qualification.",
      "Conversion tracking.",
      "Business development.",
    ],
  },
  {
    id: 4,
    company: "Indian Railways",
    position: "Management Observation Intern",
    duration: "January 2022 – April 2022",
    location: "Dahod",
    responsibilities: [
      "Operational workflow analysis.",
      "Process improvement observations.",
      "Cross-functional coordination.",
      "Documentation and reporting.",
    ],
  },
];
