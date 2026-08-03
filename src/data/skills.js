export const skillCategories = [
  { id: "all", name: "All Skills" },
  { id: "frontend", name: "Frontend Development" },
  { id: "backend", name: "Backend & Systems" },
  { id: "ai-vision", name: "AI & Computer Vision" },
  { id: "database", name: "Database & SQL" },
  { id: "dsa", name: "Data Structures & Algo" },
  { id: "tools", name: "Tools & DevOps" }
];

export const skillsData = [
  // Frontend
  { name: "React.js", level: 90, category: "frontend", icon: "FaReact", color: "#61dafb" },
  { name: "JavaScript (ES6+)", level: 92, category: "frontend", icon: "SiJavascript", color: "#f7df1e" },
  { name: "HTML5 & CSS3", level: 95, category: "frontend", icon: "FaHtml5", color: "#e34f26" },
  { name: "XML", level: 85, category: "frontend", icon: "FaCode", color: "#00599c" },

  // Backend
  { name: "Python", level: 95, category: "backend", icon: "FaPython", color: "#3776ab" },
  { name: "Django", level: 88, category: "backend", icon: "SiDjango", color: "#092e20" },
  { name: "Tkinter / GUI", level: 90, category: "backend", icon: "FaDesktop", color: "#ff6b6b" },
  { name: "Object-Oriented Programming (OOP)", level: 92, category: "backend", icon: "FaCubes", color: "#4ecdc4" },

  // AI & Vision
  { name: "OpenCV", level: 88, category: "ai-vision", icon: "SiOpencv", color: "#5c3ee8" },
  { name: "InsightFace / Deep Learning", level: 82, category: "ai-vision", icon: "FaBrain", color: "#ff007f" },
  { name: "HSV Image Processing", level: 90, category: "ai-vision", icon: "FaEye", color: "#00f3ff" },
  { name: "ESP32 Hardware Integration", level: 85, category: "ai-vision", icon: "FaMicrochip", color: "#e7352f" },

  // Database
  { name: "SQL / MySQL", level: 88, category: "database", icon: "SiMysql", color: "#4479a1" },
  { name: "MongoDB (Basics)", level: 75, category: "database", icon: "SiMongodb", color: "#47a248" },

  // Data Structures & Algorithms
  { name: "Arrays & Strings", level: 92, category: "dsa", icon: "FaListOl", color: "#9b59b6" },
  { name: "Recursion & Logic", level: 88, category: "dsa", icon: "FaProjectDiagram", color: "#e67e22" },
  { name: "Big-O Time Complexity", level: 90, category: "dsa", icon: "FaChartLine", color: "#2ecc71" },

  // Tools & IDEs
  { name: "Git & GitHub", level: 90, category: "tools", icon: "FaGithub", color: "#ffffff" },
  { name: "VS Code", level: 95, category: "tools", icon: "SiVisualstudiocode", color: "#007acc" },
  { name: "Power BI", level: 82, category: "tools", icon: "SiPowerbi", color: "#f2c811" },
  { name: "Excel", level: 85, category: "tools", icon: "FaFileExcel", color: "#1f7244" },
  { name: "Anaconda Navigator", level: 85, category: "tools", icon: "SiAnaconda", color: "#44a833" }
];
