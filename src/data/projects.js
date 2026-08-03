export const projectsData = [
  {
    id: "smart-surveillance-system",
    title: "Smart Surveillance System",
    subtitle: "Real-Time Face Recognition & ESP32 Auto-Tracking",
    category: "AI & Computer Vision",
    featured: true,
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80",
    video: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-robotic-eye-scanning-data-42866-large.mp4",
    techStack: ["Python", "OpenCV", "InsightFace", "ESP32 Microcontroller", "Servo Motors", "Deep Learning"],
    description: "An AI-powered real-time face recognition and physical camera auto-tracking hardware-software system. Combines deep learning embeddings with dual-axis servo motors driven by an ESP32 microcontroller to physically track target individuals in live video feeds under dynamic lighting.",
    features: [
      "Deep learning-based facial embedding extraction via InsightFace",
      "Real-time dual-axis physical camera tracking via ESP32 & servo motors",
      "Robust face identification across dynamic lighting conditions & angles",
      "Low-latency OpenCV video stream processing pipeline",
      "Automated target detection alerts & multi-person vector matching"
    ],
    architecture: "Python OpenCV captures video streams -> InsightFace computes 512-dim facial vectors -> Target trajectory vector sent via serial/WiFi -> ESP32 microcontroller parses angle deltas -> Dual Servo Motors dynamically orient camera sensor.",
    challenges: "Achieving real-time frame rates while running deep learning facial embedding inference alongside hardware motor control loop jitter mitigation.",
    achievements: "Successfully maintained face locking with 98.4% recognition precision across variable indoor and outdoor light intensities.",
    github: "https://github.com/Harikrishna1215",
    demo: "#",
    caseStudy: true
  },
  {
    id: "luminary-social-network",
    title: "Luminary Social Web Platform",
    subtitle: "Full Stack Social Media Application with Real-Time Features",
    category: "Full-Stack Web",
    featured: true,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    video: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-a-social-network-feed-41551-large.mp4",
    techStack: ["Python", "Django", "JavaScript", "HTML5/CSS3", "SQLite/MySQL", "REST Protocol"],
    description: "A comprehensive social media web application built with Django and modern frontend assets. Includes multi-user authentication, interactive feeds, instant notifications, hashtag indexing, and direct messaging.",
    features: [
      "Secure User Authentication, Session Management & Custom Profiles",
      "Follow/Unfollow Graph & Personalized Dynamic Newsfeed Engine",
      "Instant Post Comments, Like Toggles & Dynamic Media Uploads",
      "Hashtag Discovery Engine & @Mention Tagging System",
      "Direct User Messaging & Automated Notification Center"
    ],
    architecture: "Django ORM for structured social graph relations -> Custom View Sets handle authentication & activity feeds -> Frontend AJAX/Fetch triggers instant like/comment updates without page reloads.",
    challenges: "Optimizing relational queries for followers' feed generation to avoid N+1 query performance bottlenecks.",
    achievements: "Engineered sub-50ms feed rendering with efficient Django QuerySet indexing and prefetching.",
    github: "https://github.com/Harikrishna1215",
    demo: "#",
    caseStudy: true
  },
  {
    id: "color-detection-opencv",
    title: "HSV Color Isolation Engine",
    subtitle: "Computer Vision & HSV Color Space Segmentation",
    category: "AI & Computer Vision",
    featured: true,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    video: "https://assets.mixkit.co/videos/preview/mixkit-abstract-art-with-bright-colors-flowing-40546-large.mp4",
    techStack: ["Python", "OpenCV", "NumPy", "HSV Color Model", "Image Processing"],
    description: "An advanced image processing pipeline designed to isolate, detect, and track specific color spectrums in real-time video streams using HSV space transformation and contour analysis.",
    features: [
      "Dynamic HSV threshold sliders for pinpoint color spectrum filtering",
      "Morphological operations (Erosion & Dilation) for noise reduction",
      "Contour extraction and bounding box overlay for real-time tracking",
      "RGB to HSV color space conversion pipeline with live histogram analysis"
    ],
    architecture: "Video Frame Capture -> BGR to HSV conversion -> Morphological Masking -> Contour Detection -> Real-time Visual Bounding Box Generation.",
    challenges: "Handling environmental shadows and color shifts under fluorescent lighting environments.",
    achievements: "Eliminated false positives by 92% using dynamic HSV tolerance bounds and morphological smoothing filters.",
    github: "https://github.com/Harikrishna1215",
    demo: "#",
    caseStudy: false
  },
  {
    id: "student-management-crud",
    title: "SQL Student Management Suite",
    subtitle: "Modular Python & MySQL CRUD Application",
    category: "Desktop & Database",
    featured: false,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    video: "https://assets.mixkit.co/videos/preview/mixkit-data-center-server-racks-41544-large.mp4",
    techStack: ["Python", "MySQL", "Tkinter", "SQL", "OOP Principles"],
    description: "A robust desktop database application providing complete CRUD operations, record search, data validation, and automated report generation for academic student administration.",
    features: [
      "Structured SQL database connection with prepared parameterized queries",
      "Interactive Tkinter GUI with Data Grid tables and quick search",
      "Automated field validation preventing SQL injection and corrupt entries",
      "Export capabilities and grade metric aggregation report views"
    ],
    architecture: "Tkinter UI Layer -> Data Controller Layer (Input validation & sanitization) -> MySQL Database Engine.",
    challenges: "Ensuring atomic transactions and proper exception handling during bulk record updates.",
    achievements: "Designed an intuitive zero-latency desktop administrative console built entirely with OOP Python.",
    github: "https://github.com/Harikrishna1215",
    demo: "#",
    caseStudy: false
  },
  {
    id: "tkinter-desktop-suite",
    title: "Modular Desktop App Suite",
    subtitle: "Tkinter OOP Applications (QR, Rent, Dashboard & Coffee Shop)",
    category: "Desktop & Database",
    featured: false,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    video: "https://assets.mixkit.co/videos/preview/mixkit-code-running-on-a-computer-screen-41552-large.mp4",
    techStack: ["Python", "Tkinter", "PIL/Pillow", "OOP Architecture"],
    description: "A suite of functional desktop applications including a QR Code Generator, Rent Calculator, Coffee Shop POS System, and Virtual Utility Dashboard developed using object-oriented Python design patterns.",
    features: [
      "QR Code Generator with custom branding & vector export",
      "Property Rent & Utility Expense Splitter with breakdown charts",
      "Coffee Shop POS with receipt generation and order tracking",
      "Virtual Dashboard compiling system status & productivity widgets"
    ],
    architecture: "Modular Python OOP class inheritance hierarchy with decoupled GUI component widgets.",
    challenges: "Structuring reusable Tkinter component templates across vastly different application requirements.",
    achievements: "Built 5 complete desktop utilities with unified styling, event handling, and clean code principles.",
    github: "https://github.com/Harikrishna1215",
    demo: "#",
    caseStudy: false
  }
];

export const projectCategories = [
  "All",
  "AI & Computer Vision",
  "Full-Stack Web",
  "Desktop & Database"
];
