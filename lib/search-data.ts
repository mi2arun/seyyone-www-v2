export interface SearchDocument {
  id: string;
  title: string;
  snippet: string;
  url: string;
  category: string;
}

export const searchIndex: SearchDocument[] = [
  {
    id: "home",
    title: "Seyyone Home",
    snippet: "Healthcare Back Office Services. HIPAA compliant medical transcription, billing, coding, and EHR support.",
    url: "/",
    category: "Page"
  },
  {
    id: "about",
    title: "About Us",
    snippet: "Learn more about Seyyone's mission, history, and commitment to healthcare BPO.",
    url: "/about",
    category: "Page"
  },
  {
    id: "about-life",
    title: "Life at Seyyone",
    snippet: "Discover our work culture, employee benefits, and what it's like to work with us.",
    url: "/about/life-at-seyyone",
    category: "About"
  },
  {
    id: "about-testimonials",
    title: "Client Testimonials",
    snippet: "Read what our healthcare and software clients say about our services.",
    url: "/about/testimonials",
    category: "About"
  },
  {
    id: "med-record-sum",
    title: "Medical Record Summarization",
    snippet: "Accurate and concise summarization of patient medical records.",
    url: "/medical/medical-record-summarization",
    category: "Medical Services"
  },
  {
    id: "med-scribe",
    title: "Medical Scribe",
    snippet: "Real-time, virtual medical scribing to reduce physician burnout.",
    url: "/medical/medical-scribe",
    category: "Medical Services"
  },
  {
    id: "med-billing",
    title: "Medical Billing",
    snippet: "End-to-end medical billing and revenue cycle management (RCM) services.",
    url: "/medical/medical-billing",
    category: "Medical Services"
  },
  {
    id: "peer-review",
    title: "Peer Review Summary",
    snippet: "Comprehensive summaries for medical peer reviews and insurance claims.",
    url: "/medical/peer-review-summary",
    category: "Medical Services"
  },
  {
    id: "aps-summary",
    title: "APS Summary",
    snippet: "Attending Physician Statement summaries for life insurance underwriting.",
    url: "/medical/aps-summary",
    category: "Medical Services"
  },
  {
    id: "ehr-emr",
    title: "EHR/EMR Services",
    snippet: "Support and data entry for leading Electronic Health Records systems.",
    url: "/medical/ehr-emr",
    category: "Medical Services"
  },
  {
    id: "med-transcription",
    title: "Medical Transcription",
    snippet: "High-quality, secure, and HIPAA-compliant medical transcription services.",
    url: "/medical/medical-transcription",
    category: "Medical Services"
  },
  {
    id: "soft-services",
    title: "Software Services",
    snippet: "Custom software development for healthcare and enterprise clients.",
    url: "/technology/software-services",
    category: "Technology"
  },
  {
    id: "cloud-solutions",
    title: "Cloud Solutions",
    snippet: "Secure cloud migration and management for healthcare organizations.",
    url: "/technology/cloud-solutions",
    category: "Technology"
  },
  {
    id: "ai-ml",
    title: "AI/ML Solutions",
    snippet: "Artificial intelligence and machine learning applications for data analytics.",
    url: "/technology/ai-ml-solutions",
    category: "Technology"
  },
  {
    id: "mobile-solutions",
    title: "Mobile Solutions",
    snippet: "iOS and Android app development focused on patient engagement.",
    url: "/technology/mobile-solutions",
    category: "Technology"
  },
  {
    id: "talent-mgmt",
    title: "Talent Management",
    snippet: "IT staffing and software talent recruitment services.",
    url: "/technology/talent-management",
    category: "Technology"
  },
  {
    id: "remote-infra",
    title: "Remote Hardware Infra",
    snippet: "Managed remote infrastructure and IT support.",
    url: "/technology/remote-hardware-infra",
    category: "Technology"
  },
  {
    id: "analytics",
    title: "Analytics & Reporting",
    snippet: "Data visualization, BI, and custom reporting dashboards.",
    url: "/technology/analytics-reporting",
    category: "Technology"
  },
  {
    id: "insights",
    title: "Insights & Resources",
    snippet: "Blogs, articles, case studies, and white papers from Seyyone.",
    url: "/insights",
    category: "Page"
  },
  {
    id: "careers",
    title: "Careers",
    snippet: "Join Seyyone. View our current job openings and apply online.",
    url: "/careers",
    category: "Page"
  },
  {
    id: "contact",
    title: "Contact Us",
    snippet: "Get in touch with Seyyone for business inquiries or support.",
    url: "/contact",
    category: "Page"
  },
  {
    id: "faq",
    title: "Frequently Asked Questions",
    snippet: "Answers to common questions about our transcription, billing, and IT services.",
    url: "/faq",
    category: "Page"
  },
  {
    id: "hipaa",
    title: "HIPAA Compliance",
    snippet: "Learn how we ensure strict data security and HIPAA compliance in all our services.",
    url: "/hipaa-compliance",
    category: "Page"
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    snippet: "Seyyone privacy policy and data handling guidelines.",
    url: "/privacy-policy",
    category: "Page"
  }
];
