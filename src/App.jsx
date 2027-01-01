import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  CarFront,
  ChartNoAxesCombined,
  Code2,
  Database,
  Film,
  GraduationCap,
  House,
  Menu,
  MessageSquareText,
  PanelsTopLeft,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Terminal,
  UsersRound,
  X
} from "lucide-react";
import {
  siCss,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJupyter,
  siMysql,
  siNumpy,
  siPandas,
  siPython,
  siR,
  siReact,
  siScikitlearn,
  siStreamlit,
  siTailwindcss,
  siTensorflow,
  siJavascript
} from "simple-icons";
import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

const currentYear = new Date().getFullYear();

const routes = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" }
];

const pageTitles = {
  "/": "Gowtham K R — AI/ML Engineer",
  "/about": "About — Gowtham K R",
  "/skills": "Skills — Gowtham K R",
  "/experience": "Experience — Gowtham K R",
  "/projects": "Projects — Gowtham K R",
  "/contact": "Contact — Gowtham K R"
};

const cosmicStarPositions = [
  { x: 0.138, y: 0.057, period: 4200, phase: 0.2, prominence: 1 },
  { x: 0.318, y: 0.096, period: 5700, phase: 1.5, prominence: 1.35 },
  { x: 0.411, y: 0.076, period: 4600, phase: 2.8, prominence: 1.1 },
  { x: 0.481, y: 0.134, period: 6300, phase: 4.1, prominence: 1 },
  { x: 0.111, y: 0.117, period: 5200, phase: 5.4, prominence: 1.1 },
  { x: 0.368, y: 0.157, period: 6800, phase: 0.9, prominence: 1 },
  { x: 0.255, y: 0.24, period: 4900, phase: 3.2, prominence: 1.25 },
  { x: 0.372, y: 0.221, period: 7400, phase: 5.8, prominence: 1 },
  { x: 0.884, y: 0.087, period: 6100, phase: 2.1, prominence: 1.2 },
  { x: 0.861, y: 0.144, period: 5300, phase: 4.8, prominence: 1 },
  { x: 0.657, y: 0.085, period: 7100, phase: 1.1, prominence: 1 },
  { x: 0.194, y: 0.021, period: 3900, phase: 4.4, prominence: 1.4 },
  { x: 0.817, y: 0.023, period: 6500, phase: 0.6, prominence: 1.15 },
  { x: 0.283, y: 0.106, period: 4800, phase: 2.4, prominence: 1 },
  { x: 0.353, y: 0.253, period: 7200, phase: 5.1, prominence: 1.2 },
  { x: 0.727, y: 0.115, period: 5400, phase: 3.6, prominence: 1.1 },
  { x: 0.145, y: 0.151, period: 6100, phase: 1.8, prominence: 1 },
  { x: 0.406, y: 0.27, period: 4500, phase: 5.7, prominence: 1.25 },
  { x: 0.586, y: 0.21, period: 7600, phase: 0.4, prominence: 1 },
  { x: 0.627, y: 0.064, period: 5000, phase: 3.1, prominence: 1.15 },
  { x: 0.971, y: 0.036, period: 6900, phase: 4.7, prominence: 1 },
  { x: 0.907, y: 0.057, period: 5600, phase: 2.7, prominence: 1.2 },
  { x: 0.188, y: 0.174, period: 4400, phase: 0.8, prominence: 1 }
];

function getCosmicImageLayout(width, height, isHome) {
  const horizontalPosition = isHome
    ? width <= 640 ? 0.74 : width <= 1080 ? 0.58 : 0.54
    : width <= 1080 ? 0.72 : 0.5;
  const scale = Math.max(width / 1672, height / 941);
  const imageWidth = 1672 * scale;
  const imageHeight = 941 * scale;

  return {
    scale,
    offsetX: (width - imageWidth) * horizontalPosition,
    offsetY: (height - imageHeight) * 0.5,
    imageWidth,
    imageHeight
  };
}

const skillCategories = [
  {
    icon: Code2,
    accent: "#ffbf5b",
    title: "Programming Languages & Concepts",
    items: ["Python", "Java", "R", "Object-Oriented Programming (OOP)"]
  },
  {
    icon: PanelsTopLeft,
    accent: "#7f9cff",
    title: "Web Technologies & Frameworks",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "FastAPI", "Flask", "Streamlit"]
  },
  {
    icon: ChartNoAxesCombined,
    accent: "#62d9c6",
    title: "Data Analysis & Visualization",
    items: ["Pandas", "NumPy", "Matplotlib", "Power BI", "Microsoft Excel", "Exploratory Data Analysis (EDA)", "Statistical Analysis"]
  },
  {
    icon: BrainCircuit,
    accent: "#aa94ff",
    title: "Machine Learning",
    items: ["Scikit-learn", "TensorFlow", "XGBoost", "SMOTE", "Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Feature Engineering", "Model Evaluation", "Cross-Validation", "Hyperparameter Tuning"]
  },
  {
    icon: Sparkles,
    accent: "#eb88c6",
    title: "AI & Generative AI",
    items: ["Natural Language Processing (NLP)", "Retrieval-Augmented Generation (RAG)", "Large Language Models (LLMs)", "Vector Databases"]
  },
  {
    icon: Database,
    accent: "#65d89c",
    title: "Databases & Core Concepts",
    items: ["SQL", "MySQL", "Data Structures & Algorithms (DSA)"]
  },
  {
    icon: Terminal,
    accent: "#78c5ff",
    title: "Developer Tools",
    items: ["Git", "GitHub", "Visual Studio Code", "Jupyter Notebook"]
  }
];

const skillBrandIcons = {
  Python: siPython,
  R: siR,
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  FastAPI: siFastapi,
  Flask: siFlask,
  Streamlit: siStreamlit,
  Pandas: siPandas,
  NumPy: siNumpy,
  "Scikit-learn": siScikitlearn,
  TensorFlow: siTensorflow,
  MySQL: siMysql,
  Git: siGit,
  GitHub: siGithub,
  "Jupyter Notebook": siJupyter
};

const experiences = [
  {
    company: "Aqmenz Automation Private Limited",
    role: "Predictive Data Analytics Using Machine Learning and Power BI",
    dates: "July – October 2026",
    duration: "4 months",
    description: "Worked on practical data analytics and machine learning tasks, gaining experience in Python, data preprocessing, exploratory analysis and visualization.",
    projects: [
      {
        name: "Road Accident Severity Prediction",
        description: "Applied machine learning techniques to accident-related data to predict accident severity."
      },
      {
        name: "E-commerce Dashboards",
        description: "Developed interactive dashboards to analyze and visualize e-commerce data."
      }
    ],
    technologies: ["Python", "Data Preprocessing", "EDA", "Machine Learning", "Power BI"]
  },
  {
    company: "QSkill",
    role: "AI/ML Intern",
    dates: "14 September – 14 October 2026",
    duration: "1 month",
    description: "Gained practical experience in machine learning workflows, model development and predictive analysis.",
    projects: [
      {
        name: "Email Spam Detection",
        description: "Developed a machine learning model to classify emails as spam or legitimate."
      },
      {
        name: "House Price Prediction",
        description: "Developed a predictive machine learning model to estimate house prices."
      }
    ],
    technologies: ["Python", "Machine Learning", "Scikit-learn", "Classification", "Regression"]
  },
  {
    company: "QSkill",
    role: "Python Development Intern",
    dates: "1 June – 1 July 2026",
    duration: "31 days",
    description: "Strengthened Python programming skills through practical programming exercises and data analysis tasks.",
    projects: [
      {
        name: "Matrix Operations",
        description: "Implemented mathematical matrix operations using Python."
      },
      {
        name: "Netflix Exploratory Data Analysis",
        description: "Explored and analyzed Netflix content data to identify patterns and insights."
      }
    ],
    technologies: ["Python", "NumPy", "Data Analysis", "EDA"]
  }
];

const featuredProjects = [
  {
    id: "vidyasetu",
    number: "01",
    group: "flagship",
    filters: ["ai", "nlp"],
    visual: "network",
    icon: GraduationCap,
    illustrationColor: "#a79aff",
    title: "VidyaSetu",
    category: "Full-Stack AI Platform",
    status: "In Progress",
    gallerySummary: "An AI-powered student learning and career development platform designed to bridge the gap between student skills and industry requirements through resume intelligence, personalized learning roadmaps and academic AI assistance.",
    description: "An AI-powered student learning and career development platform designed to bridge the gap between student skills and industry requirements through resume intelligence, personalized learning roadmaps and academic AI assistance.",
    mainSkills: ["React", "Tailwind CSS", "Python", "FastAPI", "NLP", "RAG", "ESCO"],
    scopeNote: "Work in progress. The scope below includes in-development and planned capabilities; not all functionality is implemented.",
    featureGroups: [
      {
        title: "In development",
        features: [
          {
            title: "Resume Intelligence",
            description: "Designed to compare resume skills with target job descriptions and identify present, partial, and missing skills."
          },
          {
            title: "Personalized Learning Roadmap",
            description: "Designed to build structured learning paths based on skill gaps, dependencies, and available study time."
          },
          {
            title: "Career Guidance",
            description: "Career recommendations, interview preparation, and internship or project suggestions are in scope."
          }
        ]
      },
      {
        title: "Planned",
        planned: true,
        features: [
          {
            title: "AI Study Assistant",
            description: "Planned RAG-powered academic assistance using uploaded learning materials."
          },
          {
            title: "Progress Tracking",
            description: "Planned student learning progress monitoring."
          }
        ]
      }
    ],
    technologies: ["React", "Tailwind CSS", "Python", "FastAPI", "NLP", "RAG", "ESCO"],
    repositoryUrl: "https://github.com/gowthamkr-55/vidyasetu"
  },
  {
    id: "credit-card-fraud-detection",
    number: "02",
    group: "major",
    filters: ["ai"],
    visual: "fraud",
    icon: ShieldCheck,
    illustrationColor: "#b28aff",
    title: "Credit Card Fraud Detection",
    category: "Imbalanced Binary Classification",
    status: "Completed",
    gallerySummary: "An end-to-end machine learning solution for identifying fraudulent financial transactions in highly imbalanced transaction data.",
    description: "An end-to-end machine learning solution for identifying fraudulent financial transactions in highly imbalanced transaction data.",
    mainSkills: ["Python", "Scikit-learn", "SMOTE", "XGBoost", "Streamlit"],
    highlights: [
      "Exploratory Data Analysis",
      "Class imbalance handling using SMOTE",
      "Machine learning model comparison",
      "XGBoost classification",
      "Evaluation using classification metrics",
      "Interactive Streamlit prediction interface"
    ],
    implementation: "Addressed the challenge of highly imbalanced transaction data through preprocessing, SMOTE, model comparison, and XGBoost-based classification.",
    datasetStats: [
      { value: "284,807", label: "transactions" },
      { value: "492", label: "fraudulent transactions" }
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "SMOTE", "XGBoost", "Streamlit"],
    repositoryUrl: "https://github.com/gowthamkr-55/Credit-Card-Fraud-Detection-ML"
  },
  {
    id: "churnguard-ai",
    number: "03",
    group: "major",
    filters: ["ai"],
    visual: "retention",
    icon: UsersRound,
    illustration: ChartNoAxesCombined,
    illustrationColor: "#68e5ab",
    title: "ChurnGuard AI",
    category: "Customer Churn Prediction",
    status: "Completed",
    gallerySummary: "An interactive machine learning application that identifies customers at risk of leaving and supports data-driven customer retention decisions.",
    description: "An interactive machine learning application that identifies customers at risk of leaving and supports data-driven customer retention decisions.",
    mainSkills: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    highlights: [
      "Customer data preprocessing and analysis",
      "Churn pattern identification",
      "Machine learning-based prediction",
      "Customer risk identification",
      "Retention-oriented insights",
      "Interactive application interface"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    repositoryUrl: "https://github.com/gowthamkr-55/ChurnGuard-AI"
  }
];

const additionalProjects = [
  {
    id: "road-accident-severity",
    number: "04",
    group: "additional",
    filters: ["ai", "analytics"],
    visual: "road",
    icon: CarFront,
    illustrationColor: "#8fc7ff",
    title: "Road Accident Severity Prediction",
    category: "Multiclass Classification",
    status: "Completed",
    gallerySummary: "Predicts accident severity using machine learning techniques applied to accident-related data.",
    description: "Predicts accident severity using machine learning techniques applied to accident-related data.",
    mainSkills: ["Python", "Scikit-learn", "Matplotlib", "Seaborn"],
    highlights: [
      "Accident data analysis",
      "Feature preparation and engineering",
      "Multiple severity category prediction",
      "Multiclass classification",
      "Model evaluation"
    ],
    implementation: "Applied data preprocessing, exploratory analysis, feature preparation, model development, and evaluation.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    repositoryUrl: "https://github.com/gowthamkr-55/Road-Accident-Severity-Prediction"
  },
  {
    id: "house-price-prediction",
    number: "05",
    group: "additional",
    filters: ["ai", "analytics"],
    visual: "property",
    icon: House,
    illustrationColor: "#65dfff",
    title: "House Price Prediction",
    category: "Regression",
    status: "Completed",
    gallerySummary: "A supervised machine learning project that predicts house prices based on property-related features.",
    description: "A supervised machine learning project that predicts house prices based on property-related features.",
    mainSkills: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    implementation: "Applied data preprocessing, exploratory analysis, feature preparation, model training, and evaluation.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Regression"],
    repositoryUrl: "https://github.com/gowthamkr-55/house-price-prediction"
  },
  {
    id: "sentiment-analysis",
    number: "06",
    group: "additional",
    filters: ["nlp"],
    visual: "sentiment",
    icon: MessageSquareText,
    illustrationColor: "#c89bff",
    title: "Sentiment Analysis using TextBlob",
    category: "NLP / Sentiment Analysis",
    status: "Completed",
    gallerySummary: "A Flask-based web application that analyses text and identifies positive, negative and neutral sentiment using TextBlob.",
    description: "A Flask-based web application that analyses text and identifies positive, negative and neutral sentiment using TextBlob.",
    mainSkills: ["Python", "TextBlob", "NLP", "Flask"],
    implementation: "Incorporated polarity and subjectivity analysis.",
    technologies: ["Python", "TextBlob", "NLP", "Flask", "HTML", "CSS"],
    repositoryUrl: "https://github.com/gowthamkr-55/sentiment-analysis"
  },
  {
    id: "netflix-eda",
    number: "07",
    group: "additional",
    filters: ["analytics"],
    visual: "entertainment",
    icon: Film,
    illustrationColor: "#ff9ba7",
    title: "Netflix Exploratory Data Analysis",
    category: "Exploratory Data Analysis",
    status: "Completed",
    gallerySummary: "An exploratory data analysis project investigating Netflix content distribution, genres, release trends and country-wise content patterns.",
    description: "An exploratory data analysis project investigating Netflix content distribution, genres, release trends and country-wise content patterns.",
    mainSkills: ["Python", "Pandas", "NumPy", "Matplotlib"],
    highlights: [
      "Data cleaning and preprocessing",
      "Content distribution analysis",
      "Genre and release trend analysis",
      "Data visualization"
    ],
    datasetStats: [
      { value: "5,837", label: "records" },
      { value: "5,780", label: "unique titles" }
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    repositoryUrl: "https://github.com/gowthamkr-55/Netflix-EDA-Project"
  },
  {
    id: "e-commerce-dashboards",
    number: "08",
    group: "additional",
    filters: ["business"],
    visual: "commerce",
    icon: ShoppingCart,
    illustrationColor: "#7ce2ce",
    title: "E-commerce Dashboards",
    category: "Business Intelligence",
    status: "Completed",
    gallerySummary: "Interactive Power BI dashboards designed to analyse e-commerce performance, sales trends, customer behaviour and product-level insights.",
    description: "Interactive Power BI dashboards designed to analyse e-commerce performance, sales trends, customer behaviour and product-level insights.",
    mainSkills: ["Power BI", "Power Query", "DAX", "Microsoft Excel"],
    highlights: [
      "E-commerce data preparation",
      "Sales and revenue analysis",
      "Product and category insights",
      "Customer and order analysis",
      "Interactive dashboard visualizations"
    ],
    technologies: ["Power BI", "Power Query", "DAX", "Microsoft Excel"]
  }
];

const projectGallery = [...featuredProjects, ...additionalProjects];

const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "nlp", label: "NLP" },
  { id: "analytics", label: "Data Analytics" },
  { id: "business", label: "Business Intelligence" }
];

function PageIntro({ number, eyebrow, title, description }) {
  return (
    <header className="page-intro">
      <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-description">{description}</p>
    </header>
  );
}

function SiteHeader({ activePath }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" href="/" aria-label="Gowtham K R home">
          <span className="site-brand-mark" aria-hidden="true">G</span>
          <span className="site-brand-copy">
            <strong>GOWTHAM K R</strong>
            <small>AI / ML · DATA</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {routes.map(route => (
            <a
              className={route.path === activePath ? "site-nav-link site-nav-link--active" : "site-nav-link"}
              href={route.path}
              key={route.path}
              aria-current={route.path === activePath ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {route.label}
            </a>
          ))}
        </nav>

        <a className="header-contact-link" href="/contact">
          Let&apos;s connect <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function CosmicSceneLayers() {
  const starsCanvasRef = useRef(null);
  const waterCanvasRef = useRef(null);
  const treesCanvasRef = useRef(null);

  useEffect(() => {
    const starsCanvas = starsCanvasRef.current;
    const waterCanvas = waterCanvasRef.current;
    const treesCanvas = treesCanvasRef.current;
    const starsContext = starsCanvas?.getContext("2d", { alpha: true });
    const waterContext = waterCanvas?.getContext("2d", { alpha: true });
    const treesContext = treesCanvas?.getContext("2d", { alpha: true });
    if (!starsCanvas || !waterCanvas || !treesCanvas || !starsContext || !waterContext || !treesContext) {
      return undefined;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pixelRatio = 1;
    let shootingStar = null;
    let nextShootingAt = 0;
    let treeMask = null;
    const ripples = Array.from({ length: 34 }, () => ({
      phase: Math.random() * 0.38,
      y: 0.84 + Math.random() * 0.13,
      speed: (0.008 + Math.random() * 0.018) * (Math.random() < 0.5 ? -1 : 1),
      length: 24 + Math.random() * 70,
      width: 0.8 + Math.random() * 1.25,
      phaseOffset: Math.random() * Math.PI * 2,
      violet: Math.random() < 0.32
    }));

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      [starsCanvas, waterCanvas, treesCanvas].forEach(canvas => {
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        canvas.getContext("2d")?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      });
    };

    const prepareTreeMask = image => {
      const crop = { x: 0, y: 520, width: 136, height: 110 };
      const sourceCanvas = document.createElement("canvas");
      sourceCanvas.width = crop.width;
      sourceCanvas.height = crop.height;
      const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
      if (!sourceContext) return;

      sourceContext.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
      );
      const pixels = sourceContext.getImageData(0, 0, crop.width, crop.height);
      const { data } = pixels;
      const originalPixels = data.slice();

      for (let y = 1; y < crop.height - 1; y += 1) {
        for (let x = 1; x < crop.width - 1; x += 1) {
          const index = (y * crop.width + x) * 4;
          const brightness = originalPixels[index] * 0.2126
            + originalPixels[index + 1] * 0.7152
            + originalPixels[index + 2] * 0.0722;
          if (brightness > 48 || originalPixels[index + 2] > 72) {
            data[index + 3] = 0;
            continue;
          }

          let neighborBrightness = 0;
          for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
            for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
              if (!offsetX && !offsetY) continue;
              const neighbor = ((y + offsetY) * crop.width + x + offsetX) * 4;
              neighborBrightness += originalPixels[neighbor] * 0.2126
                + originalPixels[neighbor + 1] * 0.7152
                + originalPixels[neighbor + 2] * 0.0722;
            }
          }
          neighborBrightness /= 8;
          const edgeContrast = neighborBrightness - brightness;
          const alpha = edgeContrast > 3
            ? Math.min(135, Math.round((edgeContrast - 3) * 10))
            : 0;
          data[index] = 68;
          data[index + 1] = 88;
          data[index + 2] = 150;
          data[index + 3] = alpha;
        }
      }

      sourceContext.putImageData(pixels, 0, 0);
      treeMask = sourceCanvas;
    };

    const drawShootingStar = (now, layout) => {
      if (!shootingStar && now >= nextShootingAt) {
        const routes = [
          { startX: 0.68, startY: 0.045, endX: 0.81, endY: 0.15 },
          { startX: 0.2, startY: 0.05, endX: 0.32, endY: 0.15 },
          { startX: 0.48, startY: 0.035, endX: 0.59, endY: 0.14 },
          { startX: 0.82, startY: 0.065, endX: 0.71, endY: 0.15 }
        ];
        const route = routes[Math.floor(Math.random() * routes.length)];
        shootingStar = {
          startedAt: now,
          duration: 650 + Math.random() * 450,
          tailLength: 78 + Math.random() * 20,
          ...route
        };
      }

      if (!shootingStar) return;

      const progress = (now - shootingStar.startedAt) / shootingStar.duration;
      if (progress >= 1) {
        shootingStar = null;
        nextShootingAt = now + 14000 + Math.random() * 18000;
        return;
      }

      const easedProgress = progress * progress * (3 - 2 * progress);
      const headX = layout.offsetX + (
        shootingStar.startX + (shootingStar.endX - shootingStar.startX) * easedProgress
      ) * layout.imageWidth;
      const headY = layout.offsetY + (
        shootingStar.startY + (shootingStar.endY - shootingStar.startY) * easedProgress
      ) * layout.imageHeight;
      const directionX = (shootingStar.endX - shootingStar.startX) * layout.imageWidth;
      const directionY = (shootingStar.endY - shootingStar.startY) * layout.imageHeight;
      const directionLength = Math.hypot(directionX, directionY);
      const tailLength = shootingStar.tailLength * layout.scale;
      const tailX = headX - directionX / directionLength * tailLength;
      const tailY = headY - directionY / directionLength * tailLength;
      const opacity = Math.sin(progress * Math.PI) * 0.88;
      const gradient = starsContext.createLinearGradient(tailX, tailY, headX, headY);
      gradient.addColorStop(0, "rgba(151, 167, 255, 0)");
      gradient.addColorStop(0.62, `rgba(178, 191, 255, ${opacity * 0.7})`);
      gradient.addColorStop(1, `rgba(225, 233, 255, ${opacity})`);

      starsContext.save();
      starsContext.strokeStyle = gradient;
      starsContext.lineWidth = 1.8;
      starsContext.shadowColor = "rgba(142, 159, 255, .88)";
      starsContext.shadowBlur = 11;
      starsContext.beginPath();
      starsContext.moveTo(tailX, tailY);
      starsContext.lineTo(headX, headY);
      starsContext.stroke();
      starsContext.fillStyle = `rgba(235, 241, 255, ${opacity})`;
      starsContext.beginPath();
      starsContext.arc(headX, headY, 1.7 * layout.scale, 0, Math.PI * 2);
      starsContext.fill();
      starsContext.restore();
    };

    const drawStars = (now, layout) => {
      starsContext.clearRect(0, 0, width, height);
      cosmicStarPositions.forEach(star => {
        const x = layout.offsetX + star.x * layout.imageWidth;
        const y = layout.offsetY + star.y * layout.imageHeight;
        if (x < -3 || x > width + 3 || y < -3 || y > height + 3) return;

        const twinkle = (Math.sin(now / star.period * Math.PI * 2 + star.phase) + 1) * 0.5;
        const opacity = Math.min(0.94, (0.24 + twinkle * 0.53) * star.prominence);
        const radius = (0.9 + twinkle * 0.8) * star.prominence;
        const glowRadius = 5 + twinkle * 4.5 * star.prominence;
        const glow = starsContext.createRadialGradient(x, y, 0, x, y, glowRadius);
        glow.addColorStop(0, `rgba(224, 233, 255, ${opacity})`);
        glow.addColorStop(0.22, `rgba(157, 176, 255, ${opacity * 0.62})`);
        glow.addColorStop(1, "rgba(130, 148, 255, 0)");
        starsContext.fillStyle = glow;
        starsContext.beginPath();
        starsContext.arc(x, y, glowRadius, 0, Math.PI * 2);
        starsContext.fill();
        starsContext.fillStyle = `rgba(242, 246, 255, ${opacity})`;
        starsContext.beginPath();
        starsContext.arc(x, y, radius, 0, Math.PI * 2);
        starsContext.fill();
      });
      drawShootingStar(now, layout);
    };

    const drawWater = (now, layout) => {
      waterContext.clearRect(0, 0, width, height);
      const waterBoundary = [
        [0.39, 0.83],
        [0.81, 0.83],
        [0.86, 0.88],
        [0.84, 0.98],
        [0.79, 1],
        [0.4, 1]
      ];

      waterContext.save();
      waterContext.beginPath();
      waterBoundary.forEach(([x, y], index) => {
        const pointX = layout.offsetX + x * layout.imageWidth;
        const pointY = layout.offsetY + y * layout.imageHeight;
        if (index === 0) waterContext.moveTo(pointX, pointY);
        else waterContext.lineTo(pointX, pointY);
      });
      waterContext.closePath();
      waterContext.clip();
      waterContext.globalCompositeOperation = "screen";

      ripples.forEach(ripple => {
        const travel = ((ripple.phase + now / 1000 * ripple.speed) % 0.38 + 0.38) % 0.38;
        const x = layout.offsetX + (0.39 + travel) * layout.imageWidth;
        const y = layout.offsetY + ripple.y * layout.imageHeight;
        const length = ripple.length * layout.scale;
        const wave = Math.sin(now / 1700 + ripple.phaseOffset);
        const opacity = 0.16 + (wave + 1) * 0.075;
        const endX = x + length;
        const gradient = waterContext.createLinearGradient(x, y, endX, y);
        const color = ripple.violet ? "174, 145, 255" : "120, 185, 255";
        gradient.addColorStop(0, `rgba(${color}, 0)`);
        gradient.addColorStop(0.35, `rgba(${color}, ${opacity})`);
        gradient.addColorStop(0.72, `rgba(202, 220, 255, ${opacity * 0.78})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        waterContext.strokeStyle = gradient;
        waterContext.lineWidth = ripple.width * layout.scale;
        waterContext.shadowColor = ripple.violet
          ? "rgba(174, 145, 255, .42)"
          : "rgba(120, 185, 255, .48)";
        waterContext.shadowBlur = 4 * layout.scale;
        waterContext.beginPath();
        waterContext.moveTo(x, y);
        waterContext.quadraticCurveTo(
          x + length * 0.48,
          y + wave * 1.2 * layout.scale,
          endX,
          y - wave * 0.55 * layout.scale
        );
        waterContext.stroke();
      });
      waterContext.restore();
    };

    const drawTrees = (now, layout) => {
      treesContext.clearRect(0, 0, width, height);
      if (!treeMask) return;

      const treeTop = 520;
      const cropHeight = treeMask.height;
      const treeX = layout.offsetX;
      const treeY = layout.offsetY + treeTop * layout.scale;
      treesContext.save();
      treesContext.globalAlpha = 0.68;
      for (let y = 0; y < cropHeight; y += 3) {
        const rowPosition = y / cropHeight;
        const sway = Math.sin(now / 1750 + rowPosition * 2.4) * 2.1 * layout.scale * (1 - rowPosition * 0.82);
        const lift = Math.sin(now / 2300 + rowPosition * 2.1) * 0.55 * layout.scale * (1 - rowPosition);
        const stripHeight = Math.min(3, cropHeight - y);
        treesContext.drawImage(
          treeMask,
          0,
          y,
          treeMask.width,
          stripHeight,
          treeX + sway,
          treeY + y * layout.scale + lift,
          treeMask.width * layout.scale,
          stripHeight * layout.scale
        );
      }
      treesContext.restore();
    };

    const drawFrame = now => {
      animationFrame = 0;
      if (document.hidden || !motionQuery.matches) return;

      const isHome = document.querySelector(".portfolio-app")?.classList.contains("portfolio-app--home");
      const layout = getCosmicImageLayout(width, height, isHome);
      drawStars(now, layout);
      drawWater(now, layout);
      drawTrees(now, layout);
      animationFrame = window.requestAnimationFrame(drawFrame);
    };

    const stopAnimation = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      shootingStar = null;
      [starsContext, waterContext, treesContext].forEach(context => context.clearRect(0, 0, width, height));
    };

    const startAnimation = () => {
      if (!motionQuery.matches || document.hidden || animationFrame) return;
      if (!nextShootingAt) nextShootingAt = performance.now() + 2200 + Math.random() * 2600;
      animationFrame = window.requestAnimationFrame(drawFrame);
    };

    const treeImage = new Image();
    const handleTreeLoad = () => prepareTreeMask(treeImage);
    const handleTreeError = () => console.error("Could not load the Cosmic Horizon tree animation source.");
    treeImage.addEventListener("load", handleTreeLoad);
    treeImage.addEventListener("error", handleTreeError);
    treeImage.src = "/images/moon.png";

    const handleMotionChange = () => {
      if (motionQuery.matches) startAnimation();
      else stopAnimation();
    };
    const handleVisibilityChange = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);
    startAnimation();

    return () => {
      stopAnimation();
      treeImage.removeEventListener("load", handleTreeLoad);
      treeImage.removeEventListener("error", handleTreeError);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <>
      <canvas className="cosmic-star-layer" ref={starsCanvasRef} aria-hidden="true" />
      <canvas className="cosmic-water-layer" ref={waterCanvasRef} aria-hidden="true" />
      <canvas className="cosmic-tree-layer" ref={treesCanvasRef} aria-hidden="true" />
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="/">GKR<span>.</span></a>
      <p>Curiosity in. Intelligence out.</p>
      <span>© {currentYear} Gowtham K R</span>
      <a className="footer-top-link" href="/">Back to home <ArrowUpRight aria-hidden="true" /></a>
    </footer>
  );
}

function SkillCategory({ category, skillOffset }) {
  const Icon = category.icon;

  return (
    <section className="skill-category" style={{ "--skill-accent": category.accent }}>
      <header className="skill-category-heading">
        <h2>{category.title}</h2>
        <span className="skill-category-rule" aria-hidden="true" />
      </header>
      <ul className="skill-tile-grid" aria-label={`${category.title} skills`}>
        {category.items.map((item, index) => (
          <li
            className="skill-tile"
            key={item}
            style={{
              "--skill-icon-accent": item === "GitHub"
                ? "#f0f6fc"
                : skillBrandIcons[item]
                  ? `#${skillBrandIcons[item].hex}`
                  : `hsl(${((skillOffset + index) * 137.508) % 360} 78% 62%)`
            }}
          >
            <span className={`skill-tile-icon${skillBrandIcons[item] ? " skill-tile-icon--brand" : ""}`}>
              {skillBrandIcons[item]
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={skillBrandIcons[item].path} /></svg>
                : <Icon aria-hidden="true" />}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectVisual({ project }) {
  const visual = project.visual;

  return (
    <div className={`project-visual project-visual--${visual}`} aria-hidden="true">
      <div className="project-visual-label">
        <span>CONCEPTUAL VISUAL</span>
        <span>{project.number} / 08</span>
      </div>
      <svg viewBox="0 0 360 190" focusable="false">
        <path className="project-visual-grid" d="M24 42H336M24 86H336M24 130H336M74 24V166M154 24V166M234 24V166M314 24V166" />
        {visual === "network" && (
          <g className="project-visual-network">
            <path d="M76 104 142 62 202 103 274 54M76 104 148 140 202 103 278 142M142 62 148 140M274 54 278 142" />
            <circle cx="76" cy="104" r="7" /><circle cx="142" cy="62" r="7" />
            <circle cx="148" cy="140" r="7" /><circle cx="202" cy="103" r="10" />
            <circle cx="274" cy="54" r="7" /><circle cx="278" cy="142" r="7" />
          </g>
        )}
        {visual === "fraud" && (
          <g className="project-visual-chart">
            <path d="m34 132 48-18 35 13 40-68 34 47 28-17 42 21 47-55" />
            <circle cx="157" cy="59" r="7" /><circle cx="261" cy="110" r="5" />
          </g>
        )}
        {visual === "retention" && (
          <g className="project-visual-retention">
            <circle cx="115" cy="94" r="47" />
            <path d="M115 47a47 47 0 1 1-41 70" />
            <path d="M200 135h24V98h-24zm40 0h24V73h-24zm40 0h24V52h-24z" />
          </g>
        )}
        {visual === "road" && (
          <g className="project-visual-map">
            <path d="M24 132c42-19 58 7 95-9s45-48 83-35 47 3 65-19 42-19 69-28" />
            <path d="M25 51c36 17 51 9 79 25s52 9 75 29 51 17 79 2 47-3 78 21" />
            <circle cx="119" cy="123" r="6" /><circle cx="202" cy="88" r="7" /><circle cx="271" cy="69" r="6" />
          </g>
        )}
        {visual === "property" && (
          <g className="project-visual-property">
            <path d="m100 88 80-53 80 53v71H100z" />
            <path d="M151 159v-45h58v45M121 98h24v22h-24zm94 0h24v22h-24z" />
            <path d="M81 160h198" />
          </g>
        )}
        {visual === "sentiment" && (
          <g className="project-visual-sentiment">
            <path d="M62 50h156a18 18 0 0 1 18 18v41a18 18 0 0 1-18 18h-63l-29 22v-22H62a18 18 0 0 1-18-18V68a18 18 0 0 1 18-18z" />
            <path d="M77 91h16l10-17 17 35 12-23 10 5h23" />
            <circle cx="276" cy="79" r="19" /><circle cx="276" cy="128" r="12" />
          </g>
        )}
        {visual === "entertainment" && (
          <g className="project-visual-tiles">
            <rect x="48" y="46" width="72" height="96" rx="4" />
            <rect x="137" y="62" width="72" height="80" rx="4" />
            <rect x="226" y="39" width="72" height="103" rx="4" />
            <path d="M62 118h44M151 119h44M240 118h44" />
          </g>
        )}
        {visual === "commerce" && (
          <g className="project-visual-commerce">
            <path d="M52 147h256M78 147V99h35v48m32 0V70h35v77m32 0V88h35v59m32 0V49h35v98" />
            <path d="m79 82 66-26 50 16 60-33 42 15" />
            <circle cx="145" cy="56" r="4" /><circle cx="195" cy="72" r="4" />
            <circle cx="255" cy="39" r="4" /><circle cx="297" cy="54" r="4" />
          </g>
        )}
      </svg>
    </div>
  );
}

function ProjectCard({ project, onOpenDetails }) {
  const Icon = project.icon;
  const cardClasses = `project-card project-card--${project.group}`;

  return (
    <article
      className={cardClasses}
      id={project.id}
      style={{
        "--illustration-color": project.illustrationColor,
        "--stagger-index": Number(project.number) - 1
      }}
    >
      <div className="project-card-topline">
        <span className="project-index">PROJECT / {project.number}</span>
        <span className={`project-status${project.status === "In Progress" ? " project-status--progress" : ""}`}>
          <span aria-hidden="true" />{project.status}
        </span>
      </div>

      <ProjectVisual project={project} />

      <div className="project-card-summary">
        <span className="project-category-icon"><Icon aria-hidden="true" /></span>
        <div>
          <p className="project-category">{project.category}</p>
          <h2>{project.title}</h2>
        </div>
      </div>

      <p className="project-description">{project.gallerySummary}</p>

      <ul className="project-technologies" aria-label={`${project.title} main skills`}>
        {project.mainSkills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>

      <div className="project-card-actions">
        <button type="button" onClick={() => onOpenDetails(project)}>
          View Details <ArrowRight aria-hidden="true" />
        </button>
        {project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} GitHub repository (opens in a new tab)`}
          >
            <Code2 aria-hidden="true" />
            View repository
            <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <span>Source code not published</span>
        )}
      </div>
    </article>
  );
}

function ProjectDetailsDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = event => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="project-dialog-panel">
        <header className="project-dialog-header">
          <div>
            <p className="project-category">{project.category}</p>
            <span className={`project-status${project.status === "In Progress" ? " project-status--progress" : ""}`}>
              <span aria-hidden="true" />{project.status}
            </span>
          </div>
          <button
            className="project-dialog-close"
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close project details"
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <p className="project-index">PROJECT / {project.number} OF 08</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p className="project-dialog-description">{project.description}</p>

        {project.scopeNote && <p className="project-scope-note">{project.scopeNote}</p>}

        {project.datasetStats && (
          <ul className="project-detail-stats" aria-label={`${project.title} verified dataset details`}>
            {project.datasetStats.map(stat => (
              <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></li>
            ))}
          </ul>
        )}

        {project.highlights?.length > 0 && (
          <section className="project-dialog-section">
            <h3>Project highlights</h3>
            <ul className="project-highlight-list">
              {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
            </ul>
          </section>
        )}

        {project.featureGroups?.map(group => (
          <section className="project-dialog-section" key={group.title}>
            <h3>{group.title}</h3>
            {group.planned && <p className="project-scope-note">Planned; not yet implemented.</p>}
            <ul className="project-feature-list">
              {group.features.map(feature => (
                <li key={feature.title}>
                  <strong>{feature.title}</strong>
                  <span>{feature.description}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="project-dialog-section">
          <h3>Technologies</h3>
          <ul className="project-technologies project-dialog-technologies">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        </section>

        <footer className="project-dialog-actions">
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              <Code2 aria-hidden="true" /> Source code <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span>Source code not published</span>
          )}
        </footer>
      </article>
    </dialog>
  );
}

function HomePage() {
  return (
    <div className="page-frame home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow"><span>PORTFOLIO / 2026</span>ASPIRING AI/ML ENGINEER</p>
          <h1>Building intelligence<br />with <em>intention.</em></h1>
          <p className="home-hero-description">
            I&apos;m Gowtham K R, a BCA student exploring machine learning,
            data analytics, and the ideas that turn information into useful tools.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="mailto:gowthamkr55@gmail.com">
              <svg className="home-brand-logo home-brand-logo--gmail" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M3.5 20.5h3.8v-9.2L2 7.5v11.2c0 1 .6 1.8 1.5 1.8z" />
                <path fill="#34A853" d="M16.7 20.5h3.8c.9 0 1.5-.8 1.5-1.8V7.5l-5.3 3.8z" />
                <path fill="#FBBC04" d="M16.7 6.7v4.6L22 7.5V5c0-2.2-2.5-3.4-4.2-2.1z" />
                <path fill="#EA4335" d="M6 11.3V6.7l5.5 4.1c.3.2.7.2 1 0L18 6.7V2.9l-5.2 3.8c-.5.4-1.1.4-1.6 0L6 2.9C4.3 1.6 2 2.8 2 5v2.5z" />
              </svg>
              Get in touch
            </a>
            <a
              className="button-text-link"
              href="https://github.com/gowthamkr-55"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="home-brand-logo home-brand-logo--github" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#f0f6fc" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.62 5.24-5.11 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8z" />
              </svg>
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="button-text-link"
              href="https://www.linkedin.com/in/gowtham-k-r-721354315/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="home-brand-logo home-brand-logo--linkedin" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#0A66C2" d="M5.2 8.6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.5 10h3.4v10.5H3.5zM9 10h3.3v1.4h.05c.46-.87 1.58-1.78 3.25-1.78 3.47 0 4.11 2.28 4.11 5.24v5.63h-3.44v-4.99c0-1.19-.02-2.72-1.66-2.72-1.67 0-1.93 1.3-1.93 2.64v5.07H9z" />
              </svg>
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="availability-dot" aria-hidden="true" />
            <span className="hero-opportunities">OPEN TO OPPORTUNITIES</span>
            <span className="hero-footnote-divider" />
            <span>AI · ML · DATA</span>
          </div>
        </div>

      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page-frame inner-page about-page">
      <div className="about-composition">
        <div className="about-primary-column">
          <header className="page-intro about-page-intro">
            <p className="eyebrow"><span>01 / PROFILE</span>A LITTLE CONTEXT</p>
            <h1>Analytical by practice.</h1>
            <p className="page-intro-description">Curious by nature.</p>
          </header>

          <section className="about-story">
            <p className="eyebrow"><span>01</span>THE APPROACH</p>
            <p className="about-context">
              A BCA student focused on building practical applications with data, code, and machine learning.
            </p>
            <p className="about-lead">
              I&apos;m <strong>Gowtham K R</strong>, a BCA student passionate about turning data and ideas into practical, intelligent applications.
            </p>
            <p>
              I enjoy solving problems through code, experimenting with machine learning,
              and bringing concepts to life through real-world projects.
            </p>
            <p>
              Driven by curiosity and continuous learning, I&apos;m currently exploring
              Generative AI and working towards a career in AI/ML Engineering.
            </p>
            <div className="about-focus">
              <h2>Areas of interest</h2>
              <ul>
                <li>AI &amp; Machine Learning</li>
                <li>Data Analytics</li>
                <li>Intelligent Applications</li>
              </ul>
            </div>
          </section>
        </div>

        <aside className="about-aside">
          <figure className="about-portrait">
            <img
              src="/images/GowthamKR-cosmic.png"
              alt="Portrait of Gowtham K R"
              width="738"
              height="828"
              decoding="async"
            />
          </figure>

          <section className="academic-profile">
            <div className="academic-profile-heading">
              <span className="academic-icon"><GraduationCap aria-hidden="true" /></span>
              <div>
                <p className="eyebrow">ACADEMIC PROFILE</p>
                <h2>Learning with purpose.</h2>
              </div>
              <div className="academic-score">
                <span>CGPA</span>
                <strong>9.03</strong>
              </div>
            </div>
            <dl>
              <div>
                <dt>Degree</dt>
                <dd>Bachelor of Computer Applications (BCA)</dd>
              </div>
              <div>
                <dt>Institution</dt>
                <dd>National Degree College, Bagepalli</dd>
              </div>
              <div>
                <dt>Primary focus</dt>
                <dd>Artificial Intelligence &amp; Machine Learning</dd>
              </div>
              <div>
                <dt>Graduation</dt>
                <dd>June 2027 <span>Expected</span></dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>

      <section className="exploration-panel">
        <div>
          <p className="eyebrow"><span>02</span>CURRENTLY EXPLORING</p>
          <h2>Questions worth following.</h2>
        </div>
        <ul>
          <li>Large Language Models</li>
          <li>Retrieval-Augmented Generation</li>
          <li>Vector Databases</li>
        </ul>
      </section>
    </div>
  );
}

function SkillsPage() {
  return (
    <div className="page-frame inner-page">
      <PageIntro
        number="02 / TOOLKIT"
        eyebrow="TECHNICAL SKILLS"
        title={<>Tools for turning<br /><em>ideas into intelligence.</em></>}
        description="Technologies and concepts I use to build, analyze, and develop intelligent solutions."
      />
      <div className="skills-list">
        {skillCategories.map((category, index) => (
          <SkillCategory
            category={category}
            skillOffset={skillCategories.slice(0, index).reduce((total, current) => total + current.items.length, 0)}
            key={category.title}
          />
        ))}
      </div>
    </div>
  );
}

function ExperiencePage() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("experience-item--visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    timeline.querySelectorAll(".experience-item").forEach(item => {
      item.classList.add("experience-item--reveal");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-frame inner-page experience-page">
      <div className="experience-intro">
        <PageIntro
          number="CAREER JOURNEY /"
          eyebrow="PROFESSIONAL EXPERIENCE"
          title={<em>Experience.</em>}
          description="Where learning meets practical application."
        />
        <p className="experience-count"><span>03</span> EXPERIENCES</p>
      </div>

      <ol className="experience-timeline" ref={timelineRef} aria-label="Career timeline">
        {experiences.map((experience, index) => (
          <li className="experience-item" key={`${experience.company}-${experience.role}`}>
            <span className="experience-marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <article className="experience-content">
              <header className="experience-heading">
                <div className="experience-identity">
                  <p className="experience-company">
                    <span className="experience-company-mark">
                      {experience.company === "QSkill" ? (
                        <img className="experience-company-logo" src="/images/qskill-logo.png" alt="" />
                      ) : (
                        <Building2 aria-hidden="true" />
                      )}
                    </span>
                    <span>{experience.company}</span>
                  </p>
                  <h2>{experience.role}</h2>
                </div>
                <div className="experience-period">
                  <time>{experience.dates}</time>
                  {experience.duration && <span>{experience.duration}</span>}
                </div>
              </header>
              <p className="experience-description">{experience.description}</p>
              <section className="experience-projects" aria-labelledby={`experience-projects-${index}`}>
                <h3 id={`experience-projects-${index}`}>Project work</h3>
                <ul>
                  {experience.projects.map(project => (
                    <li key={project.name}>
                      <strong>{project.name}</strong>
                      <p>{project.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
              <div className="experience-skill-area">
                <p className="experience-skill-label">TECHNOLOGIES</p>
                <ul className="tag-list experience-tags" aria-label="Technologies and areas">
                  {experience.technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const closeProjectDetails = useCallback(() => setSelectedProject(null), []);
  const visibleProjects = projectGallery.filter(
    project => activeFilter === "all" || project.filters.includes(activeFilter)
  );
  const flagshipProject = visibleProjects.find(project => project.group === "flagship");
  const majorProjects = visibleProjects.filter(project => project.group === "major");
  const additionalVisibleProjects = visibleProjects.filter(project => project.group === "additional");

  return (
    <div className="page-frame inner-page projects-page">
      <header className="projects-hero">
        <div className="projects-hero-copy">
          <p className="eyebrow"><span>PORTFOLIO</span> / SELECTED WORK</p>
          <h1>Ideas into<br /><em>Intelligence.</em></h1>
          <p className="projects-hero-description">
            A collection of machine learning experiments, intelligent applications and data-driven solutions.
          </p>
          <div className="projects-hero-meta">
            <span>AI / ML <i aria-hidden="true">·</i> DATA</span>
            <span>SELECTED WORK / 08 PROJECTS</span>
          </div>
        </div>

        <div className="projects-hero-aside">
          <p className="projects-count"><strong>{String(projectGallery.length).padStart(2, "0")}</strong><span>PROJECTS<br />IN THE COLLECTION</span></p>
          <a className="projects-scroll-link" href="#project-gallery">
            <span>SCROLL TO EXPLORE</span><ArrowRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="projects-filter-panel" aria-label="Project categories">
        <div className="projects-filter-list" role="group" aria-label="Filter projects by category">
          {projectFilters.map(filter => (
            <button
              className={activeFilter === filter.id ? "project-filter project-filter--active" : "project-filter"}
              type="button"
              key={filter.id}
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="projects-result-count" aria-live="polite" aria-atomic="true">
          Showing <strong>{String(visibleProjects.length).padStart(2, "0")}</strong> / {String(projectGallery.length).padStart(2, "0")}
        </p>
      </section>

      <section className="project-gallery" id="project-gallery" aria-label="Selected projects">
        {flagshipProject && (
          <section className="project-featured-section" aria-label="Flagship project">
            <p className="project-collection-label"><span>01 / FLAGSHIP</span>In progress</p>
            <ProjectCard project={flagshipProject} onOpenDetails={setSelectedProject} />
          </section>
        )}

        {majorProjects.length > 0 && (
          <section className="project-collection" aria-label="Major machine learning projects">
            <header className="project-collection-heading">
              <p className="project-collection-label"><span>02—03 / MACHINE LEARNING</span>Completed work</p>
              <h2>Models built for<br /><em>real-world questions.</em></h2>
            </header>
            <div className="project-major-grid">
              {majorProjects.map(project => (
                <ProjectCard key={project.id} project={project} onOpenDetails={setSelectedProject} />
              ))}
            </div>
          </section>
        )}

        {additionalVisibleProjects.length > 0 && (
          <section className="project-collection" aria-label="Additional projects">
            <header className="project-collection-heading project-collection-heading--compact">
              <p className="project-collection-label"><span>04—08 / ADDITIONAL WORK</span>Across disciplines</p>
              <h2>Curiosity, in <em>practice.</em></h2>
            </header>
            <div className="project-additional-grid">
              {additionalVisibleProjects.map(project => (
                <ProjectCard key={project.id} project={project} onOpenDetails={setSelectedProject} />
              ))}
            </div>
          </section>
        )}
      </section>

      {selectedProject && (
        <ProjectDetailsDialog project={selectedProject} onClose={closeProjectDetails} />
      )}
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page-frame inner-page contact-page">
      <PageIntro
        number="05 / CONTACT"
        eyebrow="GET IN TOUCH"
        title={<>Good work starts<br />with a <em>conversation.</em></>}
        description="I’m interested in meaningful projects, opportunities, and conversations around technology."
      />

      <section className="contact-panel">
        <div className="contact-panel-copy">
          <p className="eyebrow"><span>OPEN</span>TO OPPORTUNITIES</p>
          <h2>Have an idea?<br /><em>Let&apos;s make it useful.</em></h2>
          <p>Reach out by email or find me on GitHub and LinkedIn.</p>
          <a className="button-primary" href="mailto:gowthamkr55@gmail.com">
            <svg className="contact-brand-logo contact-brand-logo--gmail" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M3.5 20.5h3.8v-9.2L2 7.5v11.2c0 1 .6 1.8 1.5 1.8z" />
              <path fill="#34A853" d="M16.7 20.5h3.8c.9 0 1.5-.8 1.5-1.8V7.5l-5.3 3.8z" />
              <path fill="#FBBC04" d="M16.7 6.7v4.6L22 7.5V5c0-2.2-2.5-3.4-4.2-2.1z" />
              <path fill="#EA4335" d="M6 11.3V6.7l5.5 4.1c.3.2.7.2 1 0L18 6.7V2.9l-5.2 3.8c-.5.4-1.1.4-1.6 0L6 2.9C4.3 1.6 2 2.8 2 5v2.5z" />
            </svg>
            gowthamkr55@gmail.com
          </a>
        </div>
        <div className="contact-links">
          <a href="https://github.com/gowthamkr-55" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile (opens in a new tab)">
            <span className="contact-brand-icon contact-brand-icon--github" aria-hidden="true">
              <svg className="contact-brand-logo" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.62 5.24-5.11 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8z" />
              </svg>
            </span>
            <span>01 / CODE</span>
            <strong>GitHub</strong>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://www.linkedin.com/in/gowtham-k-r-721354315/" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile (opens in a new tab)">
            <span className="contact-brand-icon contact-brand-icon--linkedin" aria-hidden="true">
              <svg className="contact-brand-logo" viewBox="0 0 24 24">
                <path fill="currentColor" d="M5.2 8.6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3.5 10h3.4v10.5H3.5zM9 10h3.3v1.4h.05c.46-.87 1.58-1.78 3.25-1.78 3.47 0 4.11 2.28 4.11 5.24v5.63h-3.44v-4.99c0-1.19-.02-2.72-1.66-2.72-1.67 0-1.93 1.3-1.93 2.64v5.07H9z" />
              </svg>
            </span>
            <span>02 / NETWORK</span>
            <strong>LinkedIn</strong>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="page-frame inner-page not-found-page">
      <PageIntro
        number="404 / NOT FOUND"
        eyebrow="LOST IN THE FIELD"
        title={<>This page isn&apos;t<br /><em>in the dataset.</em></>}
        description="The address may have changed. Head back to the home page to continue exploring."
      />
      <a className="button-primary" href="/">Return home <ArrowRight aria-hidden="true" /></a>
    </div>
  );
}

function App() {
  const [pathname, setPathname] = useState(
    () => window.location.pathname.replace(/\/+$/, "") || "/"
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname.replace(/\/+$/, "") || "/");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = pageTitles[pathname] || "Page not found — Gowtham K R";
  }, [pathname]);

  let page;
  switch (pathname) {
    case "/":
      page = <HomePage />;
      break;
    case "/about":
      page = <AboutPage />;
      break;
    case "/skills":
      page = <SkillsPage />;
      break;
    case "/experience":
      page = <ExperiencePage />;
      break;
    case "/projects":
      page = <ProjectsPage />;
      break;
    case "/contact":
      page = <ContactPage />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className={`portfolio-app${pathname === "/" ? " portfolio-app--home" : ""}`}>
        <CosmicSceneLayers />
        <SiteHeader activePath={pathname} />
        <main
          className={`page-main page-main--${pathname.slice(1) || "home"}`}
          id="main-content"
          key={pathname}
        >
          {page}
        </main>
        {pathname !== "/" && <SiteFooter />}
      </div>
    </>
  );
}

export default App;
