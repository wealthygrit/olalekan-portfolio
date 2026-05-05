export type Project = {
  slug: string;
  name: string;
  description: string;
  problem: string;
  approach: string;
  solution: string;
  technologies: string[];
  outcome: string;
  category: "engineering" | "web";
  imagePath: string;
};

export const projects: Project[] = [
  {
    slug: "credit-matters-academy",
    name: "Credit Matters Academy",
    description: "Educational platform for financial literacy and credit repair coaching.",
    problem: "Client needed a professional online presence to deliver courses and build trust with a finance-skeptical audience.",
    approach: "Built a WordPress site with custom theme modifications, Elementor page builder, and integrated LMS plugin for course delivery.",
    solution: "A clean, conversion-optimised educational website with course catalogue, enrollment flows, and blog.",
    technologies: ["WordPress", "Elementor", "LMS", "CSS", "PHP"],
    outcome: "Client launched successfully; course enrollments began within first week.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "nifty-package-co",
    name: "Nifty Package Co.",
    description: "E-commerce and brand site for a premium packaging solutions company.",
    problem: "Brand needed a strong digital presence that communicated premium quality and converted B2B leads.",
    approach: "Designed and built a custom WordPress site with WooCommerce, focused on photography-driven layouts and clear product categorisation.",
    solution: "A polished e-commerce site with product showcase, quote request flows, and mobile-first design.",
    technologies: ["WordPress", "WooCommerce", "Elementor", "CSS"],
    outcome: "Positive client feedback; site converted first B2B inquiry within 2 weeks of launch.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "dominion-hr",
    name: "Dominion HR",
    description: "Corporate website for an HR consultancy firm targeting mid-size businesses.",
    problem: "Firm needed a credible, professional site to attract corporate clients and communicate service offerings.",
    approach: "Built on WordPress with a corporate template, customized for brand identity, added service pages and contact forms.",
    solution: "A clean HR services website with clear service breakdown, testimonials section, and lead capture.",
    technologies: ["WordPress", "Elementor", "UI Design", "CSS"],
    outcome: "Client signed two retainer contracts within the first month of launch.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "mm-cigars",
    name: "MM Cigars",
    description: "Luxury e-commerce site for a premium cigar brand.",
    problem: "Brand needed a sophisticated online presence that matched the premium positioning of their products.",
    approach: "Built a WooCommerce store with dark, luxurious aesthetics, high-quality product imagery focus, and age verification.",
    solution: "A premium cigar e-commerce site with curated product listings, brand story section, and age gate.",
    technologies: ["WordPress", "WooCommerce", "CSS", "Elementor"],
    outcome: "Brand went live with a site that elevated their digital presence significantly.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "steel-castles",
    name: "Steel Castles",
    description: "Construction and real estate development company website.",
    problem: "Company needed a credible web presence to attract investors and showcase completed projects.",
    approach: "Designed a bold, high-impact WordPress site with project portfolio gallery, team pages, and contact integration.",
    solution: "A full corporate site with project gallery, service pages, team showcase, and lead capture forms.",
    technologies: ["WordPress", "Elementor", "CSS", "UI Design"],
    outcome: "Site went live on time; company used it in investor pitch materials.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "lokalhero",
    name: "LokalHero",
    description: "Marketplace platform connecting local service providers with consumers.",
    problem: "Platform needed a clear UX to onboard both service providers and consumers without confusion.",
    approach: "Designed user flows and built out the frontend UI components using a React-influenced approach within WordPress framework.",
    solution: "A dual-sided marketplace landing page with clear value propositions for both sides of the market.",
    technologies: ["WordPress", "UI/UX Design", "CSS", "JavaScript"],
    outcome: "MVP launched; platform began onboarding first service providers.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "ddv-financial",
    name: "DDV Financial",
    description: "Financial advisory firm website with lead generation focus.",
    problem: "Firm needed a trustworthy, compliance-friendly site that converts visitors into booked consultations.",
    approach: "Built a clean WordPress site with strong trust signals, service pages, and consultation booking integration.",
    solution: "A professional financial services site with credibility markers, service breakdown, and embedded booking.",
    technologies: ["WordPress", "Elementor", "CSS", "Booking Integration"],
    outcome: "Client reported increase in inbound consultation requests post-launch.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "dah-legal",
    name: "DAH Legal Solutions",
    description: "Legal services website for a boutique law firm.",
    problem: "Firm needed a professional online presence that communicated expertise and attracted prospective clients.",
    approach: "Designed a clean, authoritative WordPress site with practice area pages, attorney profiles, and contact forms.",
    solution: "A polished legal website with practice areas, team bios, case inquiry form, and blog for thought leadership.",
    technologies: ["WordPress", "Elementor", "CSS", "UI Design"],
    outcome: "Site positioned the firm professionally; used in networking and BD materials.",
    category: "web",
    imagePath: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "audio-amplifier",
    name: "100W Audio Power Amplifier",
    description: "High-fidelity audio amplifier with custom PCB layout and thermal management design.",
    problem: "Needed a robust, high-power audio amplifier with low distortion for live sound applications.",
    approach: "Designed the circuit schematic using complementary symmetry topology, optimized biasing, and created a custom PCB layout with proper thermal management.",
    solution: "A fully functional 100W RMS amplifier delivering clean audio output with THD under 0.05%, featuring overcurrent protection and proper heatsinking.",
    technologies: ["Circuit Design", "PCB Layout", "Analog Electronics", "KiCad", "LTSpice"],
    outcome: "Successfully built and tested — clean audio reproduction at full rated power with no oscillation or thermal issues.",
    category: "engineering",
    imagePath: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "smart-energy-plug",
    name: "Smart Energy Control Plug System",
    description: "IoT-enabled plug system for remote power monitoring and control of electrical devices.",
    problem: "Rising energy costs and inefficiency from devices left on standby required a smart monitoring solution.",
    approach: "Combined current sensing (ACS712), a microcontroller, and relay switching with a simple web interface for remote control and monitoring.",
    solution: "A smart plug that measures real-time power consumption, logs usage data, and allows remote on/off switching via web dashboard.",
    technologies: ["Embedded C", "Arduino", "ACS712", "ESP8266", "IoT", "Relay Control"],
    outcome: "Demonstrated 18% energy reduction in test environment by identifying and eliminating standby consumption.",
    category: "engineering",
    imagePath: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "water-flow-measurement",
    name: "Arduino Water Flow Measurement System",
    description: "Automated system for measuring and logging water flow rates using Hall-effect sensors.",
    problem: "Manual water flow measurement in lab settings was imprecise and time-consuming.",
    approach: "Integrated a Hall-effect flow sensor with an Arduino Uno, calibrated the pulse-per-litre rating, and built a serial-output data logger.",
    solution: "An accurate, low-cost flow measurement system reading volumes in real-time with ±2% accuracy, displaying data on an LCD and logging over serial.",
    technologies: ["Arduino", "C++", "Hall-Effect Sensors", "LCD Interface", "Serial Communication"],
    outcome: "Used in lab demonstrations; improved measurement accuracy by 40% vs manual methods.",
    category: "engineering",
    imagePath: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
  }
];
