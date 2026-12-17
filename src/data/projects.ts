export type Project = {
  id: number;
  title: string;
  objective: string;
  tagline: string;
  description: string;
  focus: string[];
  tools: string[];
  impact?: string;
  link?: string;
  github?: string;
  illustrative?: boolean; // true if dashboard preview is a mockup
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Sales Forecasting & Inventory Analysis",
    tagline: "Demand forecasting & stock-level decision support",
    objective:
      "Analyze historical sales data, demand trends, seasonality and product performance to support inventory planning decisions.",
    description:
      "A comprehensive sales analysis project that examines historical sales patterns, identifies seasonal trends, evaluates product-level performance, and provides inventory planning support to optimize stock levels and reduce carrying costs.",
    focus: [
      "Sales trend analysis",
      "Demand forecasting",
      "Product performance",
      "Inventory planning",
      "Stock-level decision support",
    ],
    tools: ["Excel", "Power BI", "SQL", "Analytical techniques"],
    illustrative: true,
  },
  {
    id: 2,
    title: "Marketing Campaign ROI Optimization",
    tagline: "Improving marketing budget allocation",
    objective:
      "Evaluate marketing campaign performance and identify opportunities to improve marketing budget allocation and customer targeting.",
    description:
      "An end-to-end evaluation of marketing campaign performance covering spend analysis, conversion tracking, customer acquisition cost, revenue tracking, and ROI evaluation. The analysis identifies which campaigns and customer segments deliver the highest return on marketing investment.",
    focus: [
      "Campaign spend analysis",
      "Conversion analysis",
      "Customer acquisition",
      "Revenue tracking",
      "ROI evaluation",
      "Customer targeting",
    ],
    tools: ["Excel", "Power BI", "Data Analytics"],
    illustrative: true,
  },
  {
    id: 3,
    title: "Experivel – B2B Restaurant Technology Startup",
    tagline: "Founder · Real-world entrepreneurial experience",
    objective:
      "Build and operate a B2B product focused on restaurant business problems, customer requirements, and operational workflows.",
    description:
      "Experivel is a B2B restaurant technology startup where I serve as Founder. Responsibilities span business development, customer requirement analysis, market research, product operations, customer feedback analysis, workflow improvement, and business strategy. This venture provides hands-on entrepreneurial experience applying business and analytical thinking to real customer problems.",
    focus: [
      "Business development",
      "Customer requirement analysis",
      "Market research",
      "Product operations",
      "Customer feedback",
      "Workflow improvement",
      "Business strategy",
    ],
    tools: ["Business Strategy", "Product Operations", "Market Research"],
    link: "https://experivel.in/",
    impact:
      "Highlighted as real-world entrepreneurial experience alongside a professional data analytics career.",
    illustrative: true,
  },
];
