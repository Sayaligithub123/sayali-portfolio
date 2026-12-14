// EDIT THIS FILE to customize your portfolio. Replace every demo URL and placeholder.
export const personal = {
  name: "Sayali Amar Kshirsagar",
  shortName: "Sayali Kshirsagar",
  role: "Full-Stack Developer",
  headline: "Turning ideas into scalable digital experiences.",
  intro: "I'm a Computer Science Engineering student passionate about building useful applications, exploring emerging technologies, and solving real-world problems through code.",
  email: "kshirsagarsayali1@gmail.com", // TODO: replace with your email
  github: "https://github.com/Sayaligithub123", // TODO: replace
  githubUsername: "Sayaligithub123", // TODO: replace
  linkedin: "https://www.linkedin.com/in/sayali-kshirsagar-2333a5257/", // TODO: replace
  photo: `${import.meta.env.BASE_URL}images/profile.jpeg`,
resume: `${import.meta.env.BASE_URL}resume/Sayali_Kshirsagar_Resume (5).pdf`, // TODO: add your photo path, e.g. "/images/profile.jpg"
};

export const roles = ["Full-Stack Developer", "Software Engineer", "Tech Enthusiast"];

export const skillGroups = [
  { title: "Programming", icon: "⌘", items: ["Java", "Python", "C", "C++", "JavaScript", "SQL"] },
  { title: "Frontend", icon: "◫", items: ["HTML", "CSS", "React.js", "Tailwind CSS"] },
  { title: "Backend", icon: "⌁", items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { title: "Mobile", icon: "▣", items: ["Flutter", "Dart"] },
  { title: "Databases", icon: "◉", items: ["MongoDB", "MySQL", "Firebase"] },
  { title: "Tools & Practices", icon: "⚙", items: ["Git", "GitHub", "Postman", "CI/CD", "API Integration", "Agile", "SDLC", "DSA"] },
];

const demoMedia = "https://placehold.co/900x560/101a2b/8ab4ff?text=NL_SQL CONVERTER";
export const projects = [
  {
    id: 1, number: "01", title: "NL-SQL Converter", category: "LLM/RAG",
    description: "Developed an AI-powered application that converts natural language questions into SQL queries, allowing users to interact with databases without writing SQL manually. It uses RAG (Retrieval-Augmented Generation) to generate context-aware queries and FastAPI for backend processing. The system also implements role-based access control (RBAC) to ensure users can execute only authorized queries. It provides accurate, secure, and easy-to-understand database insights.",
    stack: ["Python", "FastAPI", "React.js", "SQL", "RAG", "LLM"],
    image: `${import.meta.env.BASE_URL}projects/chat.png`, github: "https://github.com/Sayaligithub123/NLSQL-Converter", demo: "#",
    problem: "Interacting with databases requires knowledge of SQL, making it difficult for non-technical users to retrieve information. Writing complex queries manually is time-consuming and can lead to errors. Additionally, unrestricted database access can create security risks. Therefore, there is a need for an AI-powered system that converts natural language questions into SQL queries while providing accurate results and role-based access control to ensure secure database interaction.",
    solution: "An AI-powered chatbot that allows users to interact with databases using simple English instead of writing SQL queries manually. Users can ask questions in natural language, and the system automatically generates SQL queries, executes them, and displays results in an easy-to-understand format. It also uses RAG for context-aware query generation and role-based access control for secure database access.",
    features: ["Natural Language to SQL Conversion","RAG-Based Query Generation"," Role-Based Access Control (RBAC)","Context-Aware Chatbot","Intelligent Query Execution","Query Validation"],
     screenshots: [
    `${import.meta.env.BASE_URL}projects/chat.png`,
    `${import.meta.env.BASE_URL}projects/conn.png`
  ],
    gif: "", video: ""
  },
  {
    id: 2, number: "02", title: "Pantry Expry Tracker Application", category: "Mobile Applications",
    description: "Developed a smart pantry management application that helps users manage their food inventory and track product expiry dates. The application includes features such as adding and updating food items, barcode scanning, monitoring expiry dates, and sending expiry alerts. It uses color-coded indicators to identify products that are nearing expiry or have expired, helping users reduce food waste and manage groceries efficiently.",
    stack: ["Flutter", "Firebase", "Dart", "REST API","MongoDB"],
    image: "https://placehold.co/900x560/101a2b/8ab4ff?text=PANTRY EXPIRY TRACKER",
    github: "https://github.com/Sayaligithub123/Pantry-Expiry-Tracker", demo: "#",
    problem: "People often forget the expiry dates of food products stored in their kitchens and pantries, leading to food wastage, unnecessary expenses, and consumption of expired products. Traditional methods of tracking grocery items manually are time-consuming and inefficient. Therefore, there is a need for a smart pantry management system that tracks food inventory, monitors expiry dates, and sends timely notifications to help users reduce food waste and manage groceries efficiently.",
    solution: "A smart mobile application that helps users manage pantry items and avoid food wastage. Users can add grocery products, track their expiry dates, and receive timely reminders before products expire. The application provides an organized inventory with expiry status indicators, helping users identify which products need to be used first.",
    features: ["Barcode Scanning", "Smart Expiry Tracking", "Automated Expiry Notifications", "Color-Coded Expiry Indicators", "Smart Inventory Management", "Product Search & Filtering", "Food Waste Reduction"],
     screenshots: [
    `${import.meta.env.BASE_URL}projects/pan1.jpeg`,
    `${import.meta.env.BASE_URL}projects/pan2.jpeg`
  ],
    gif: "", video: ""
  },

{
  id: 3,
  number: "03",
  title: "Heart Disease Prediction System",
  category: "AI / ML",

  description: "An AI-powered healthcare application that analyzes patient medical data and predicts the potential risk of heart disease using machine learning techniques.",

  stack: [
    "Python",
    "Machine Learning",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Flask"
  ],

  image: "https://placehold.co/900x560/101a2b/8ab4ff?text=HEART+DISEASE+PREDICTION",

  github: "#",
  demo: "#",

  overview: "A machine learning-based prediction system designed to analyze health-related parameters and identify the potential risk of heart disease. It provides users with prediction results through a simple and interactive interface.",

  problem: "Heart disease can develop without obvious symptoms, and identifying potential risk factors early can be challenging. Manual analysis of medical parameters can also be time-consuming.",

  solution: "Developed a machine learning-based system that processes patient health parameters, applies a trained prediction model, and provides an estimated heart disease risk result.",

  features: [
    "Patient Data Input",
    "Health Parameter Analysis",
    "Machine Learning Prediction",
    "Heart Disease Risk Assessment",
    "Interactive User Interface",
    "Prediction Result Display",
    "Data Preprocessing",
    "Model Evaluation"
  ],

  screenshots: [
    "https://placehold.co/900x560/141b2a/a78bfa?text=HEART+DISEASE+PREDICTION+SCREEN"
  ],

  gif: "",
  video: ""
}
,

{
  id: 4,
  number: "04",
  title: "Route Sharing Application",
  category: "Full Stack / Mobile App",

  description: "A smart ride-sharing application that connects drivers and passengers travelling along similar routes, allowing them to share rides, split travel expenses, and track journeys in real time.",

  stack: [
    "Flutter",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "Google Maps API"
  ],

  image: "https://placehold.co/900x560/101a2b/8ab4ff?text=ROUTE+SHARING+APP",

  github: "https://github.com/Sayaligithub123/Route-Sharing-App",
  

  overview: "Route Sharing is a smart ride-pooling mobile application designed to connect drivers and passengers travelling in the same direction. It simplifies ride discovery, route tracking, and fare sharing through an interactive mobile platform.",

  problem: "Daily commuters often travel along similar routes but lack an efficient platform to find nearby passengers or drivers. Individual travelling increases transportation costs and traffic congestion.",

  solution: "Developed a Flutter-based ride-sharing application with separate driver and passenger roles, route-based ride matching, Google Maps integration, live location tracking, and automatic fare splitting.",

  features: [
    "Driver and Passenger Authentication",
    "Role-Based Profile Management",
    "Create and Join Rides",
    "Route-Based Ride Matching",
    "Google Maps Integration",
    "Real-Time Location Tracking",
    "Fare Splitting and Driver Commission",
    "Ride Details and Management",
    "Passenger Consent Form",
    "MongoDB-Based Data Management"
  ],

  screenshots: [
    "https://placehold.co/900x560/141b2a/a78bfa?text=ROUTE+SHARING+SCREEN"
  ],

  gif: "",
  video: ""
}

];


export const experience = [
  {
    role: "Full-Stack Developer Intern",
    company: "Star Maven Digital",
    date: "JAN 2026 — MAY 2026",
    description:
      "Developed and deployed cross-platform applications using Flutter and React.js, built REST APIs with Node.js, Express.js, and MongoDB, implemented role-based authentication and real-time messaging features, and collaborated on sprint management using Trello.",
    stack: ["Flutter", "Node.js", "MongoDB", "React.js"]
  },
  {
    role: "Web Developer",
    company: "Dream Technology",
    date: "JUN 2023 – JUL 2023 ",
    description:
      "Developed a digital document management system using PHP, MySQL, HTML, CSS, and Bootstrap, enabling online form submissions, document verification, and application status tracking.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"]
  }
];


export const education = [
  { degree: "B.Tech — Computer Science & Engineering", college: "NK Orchid Collegeof Engineering & Technology", date: "AUG 2024 - July (2027)Expected", CGPA: "8.4" },
  { degree: "Diploma — Computer Science & Technology", college: "Govenment Polytechnic,Solapur", date: "AUG 2021 - AUG 2027", percentage: "91.83" }
];



export const achievements = [
  {
    tag: "Certification",
    title: "NPTEL Java Certification",
    detail: "Successfully completed the NPTEL Java programming course.",
    certificate: `${import.meta.env.BASE_URL}certificates/Screenshot (23).png`
  },
  {
    tag: "Certification",
    title: "Full-Stack Java Training",
    detail: "Completed Zensar Technologies training in Java Full Stack Development, gaining practical knowledge of Java, frontend technologies, backend development, and database management.",
    certificate: `${import.meta.env.BASE_URL}certificates/zensar.jpeg`
  },
 
];

