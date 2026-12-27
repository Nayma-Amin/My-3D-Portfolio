const navLinks = [
  {
    name: "About Me",
    link: "#about",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "My Projects",
    link: "#work",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Contact Me",
    link: "#contact",
  },
];

const tags = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const btItems = [
  // { value: 2, suffix: "+", context: "Years of Experience" },
  { value: 1, suffix: "+", context: "Years of Experience" },
  { value: 12, suffix: "+", context: "Languages Learned" },
  { value: 10, suffix: "+", context: "Completed Projects" },
  { value: 90, suffix: "%", context: "Project Success Rate" },
];

const logoIconsList = [
  {
    name: "HTML5",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
    percentage: 95,
  },
  {
    name: "CSS3",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
    percentage: 90,
  },
  {
    name: "TailwindCSS",
    imgPath: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
    percentage: 85,
  },
  {
    name: "JavaScript",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
    percentage: 90,
  },
  {
    name: "TypeScript",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
    percentage: 75,
  },
  {
    name: "React",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg",
    percentage: 85,
  },
  {
    name: "Next.js",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
    percentage: 70,
  },
  {
    name: "GSAP",
    imgPath: "https://cdn.worldvectorlogo.com/logos/greensock.svg",
    percentage: 65,
  },
  {
    name: "Three.js",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/threejs/threejs-original.svg",
    percentage: 60,
  },
  {
    name: "Firebase",
    imgPath: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg",
    percentage: 80,
  },
  {
    name: "Flutter",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg",
    percentage: 75,
  },
  {
    name: "Dart",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/dart/dart-original.svg",
    percentage: 70,
  },
  {
    name: "Java",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
    percentage: 70,
  },
  {
    name: "SQL",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
    percentage: 70,
  },
  {
    name: "PHP",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg",
    percentage: 65,
  },
  {
    name: "XML",
    percentage: 70,
  },
  {
    name: "Kotlin",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kotlin/kotlin-original.svg",
    percentage: 65,
  },
  {
    name: "Android",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/android/android-original.svg",
    percentage: 70,
  },
  {
    name: "iOS",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apple/apple-original.svg",
    percentage: 65,
  },
  {
    name: "REST APIs",
    percentage: 80,
  },
  {
    name: "Riverpod",
    percentage: 75,
  },
  {
    name: "Provider",
    percentage: 75,
  },
  {
    name: "GetX",
    percentage: 75,
  },
  {
    name: "AJAX",
    percentage: 65,
  },
  {
    name: "jQuery",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jquery/jquery-original.svg",
    percentage: 65,
  },
  {
    name: "Java Swing",
    percentage: 60,
  },
  {
    name: "Figma",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg",
    percentage: 80,
  },
  {
    name: "Prototypes",
    percentage: 80,
  },
  {
    name: "Case Study",
    percentage: 75,
  },
  {
    name: "3D Modeling",
    percentage: 65,
  },
  {
    name: "Android Studio",
    percentage: 75,
  },
  {
    name: "IntelliJ IDEA",
    percentage: 70,
  },
  {
    name: "Visual Studio",
    percentage: 75,
  },
  {
    name: "Cisco Packet Tracer",
    percentage: 65,
  },
  {
    name: "Canva",
    percentage: 75,
  },
  {
    name: "Git & GitHub",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
    percentage: 80,
  },
  {
    name: "CI/CD Pipelines",
    percentage: 65,
  },
  {
    name: "Postman",
    imgPath: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg",
    percentage: 75,
  },
  {
    name: "XAMPP",
    percentage: 70,
  },
  {
    name: "Bangla",
    percentage: 100,
  },
  {
    name: "English",
    percentage: 90,
  },
  {
    name: "Hindi",
    percentage: 75,
  },
];

/*
const experienceCards = [
  {
    review: "SM Technology · On-Site · Dhaka, Bangladesh",
    imgPath: "/images/sm.png",
    title: "Executive, Jr. Flutter Developer",
    date: "February 2026 - Present",
    responsibilities: [
      "Promoted in recognition of strong performance, application development expertise, and client management skills.",
      "Delivered 7+ cross-platform and scalable mobile applications for international clients.",
      "Led 4+ mobile application projects, managing timelines, code reviews, and clean MVC/MVVM architecture while keeping clients updated.",
    ],
  },
  {
    review: "Anirix Studio · Remote",
    imgPath: "/images/as.png",
    title: "Junior Flutter Developer",
    date: "April 2025 - January 2026",
    responsibilities: [
      "Designed systems and developed cross-platform mobile applications.",
      "Worked closely with the senior development team.",
      "Studied the network and security of production software.",
      "Maintained an existing website and developed new features.",
    ],
  },
  {
    review: "ATI Limited · Hybrid",
    imgPath: "/images/ati-limited.png",
    title: "Junior Software Engineer",
    date: "February 2024 - March 2025",
    responsibilities: [
      "Performed qualitative and quantitative data analysis.",
      "Designed systems and developed cross-platform mobile applications in collaboration with senior developers.",
      "Maintained software quality and security after production release.",
    ],
  },
];
*/
const experienceCards = [
  {
    review: "SM Technology · On-Site · Dhaka, Bangladesh",
    imgPath: "/images/sm.png",
    title: "Executive, Jr. Flutter Developer",
    date: "February 2026 - Present",
    responsibilities: [
      "Promoted in recognition of strong performance, mobile application development expertise, and exceptional client management skills.",
      "Delivered 7+ cross-platform and scalable mobile applications for international clients.",
      "Led 4+ mobile application development projects while managing timelines, code reviews, and clean MVC/MVVM architecture.",
      "Collaborated with UI/UX, Backend, and SQA teams to strengthen the product experience.",
    ],
  },
  {
    review: "Anirix Studio · Remote",
    imgPath: "/images/as.png",
    title: "Intern Flutter Developer",
    date: "November 2026 - February 2026",
    responsibilities: [
      "Performed quantitative and qualitative data analysis and research to support senior developers designing scalable systems.",
      "Contributed to detailed project plans and helped strengthen client relationships.",
      "Worked with senior developers to understand state management and clean mobile application development.",
    ],
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const skillStackIcons = [
  {
    name: "Frontend Development",
    modelPath: "/models/react.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Development",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Development",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Development",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Management",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const aboutCards = [
  {
    title: "Hi, This is Nayma Amin Nishy",
    imgP: "/images/nishyDp.png",
    review: "Languages (HTML5, CSS3, TailwindCSS, Bootstrap, JS, TS) Frameworks (React, Three, Next.js, Vue, GSAP) Main Focus (UI/UX, interactivity)",
    responsibilities: [
      "I am a growing Software Engineer with a vision and mission to create something for Real World Scenarios that Provides Solutions. I have been practicing development for over 3 year and have completed several projects. I started with simple web applications and gradually moved to complex, interactive, and dynamic web and mobile applications. I enjoy the complexity of creating something from scratch and learning more than I could ever imagine. I am passionate about coding and eager to learn new technologies and improve my skills.",
      "Along with my coding interest I love doing creative learning through paintings, solving mathematical problems and puzzles. These interests align with my thought process to create something eye catchy and functional. It is always mesmerizing to see how my knowledge creates something that stands out among my other projects. I love to explore new technologies, I like the adventure of learning something from scratch. Reminds me of mountain climbing, that once felt impossible standing at the bottom but now seems like an accomplishment of dreams.",
      "I wish and pray to grow more, learn something everyday. I am eager to work with amazing people and create something innovative and revolutionary. I want to create solutions that makes life easier and enjoyable. I don't want to be just a developer but I wish to be a creator, a innovator who brings life to projects with novelty.",
    ],
  },
  {
    title: "Education - East West University",
    imgP: "/images/ewu.jpg",
    review: "Languages (Dart, Flutter) Main Focus (Cross-platform mobile development, UI/UX)",
    responsibilities: [
      "Bachelor of Science in Computer Science and Engineering from East West University (2021-2025). My journey started in Fall 2021 and eneded on Summer 2025. I have completed courses like Data Structures and Algorithms, Database Management Systems, Web Development, Mobile Application Development, Software Engineering, Computer Networks etc.",
      "In my academic life I have completed several projects, including a web-based video sharing paltform, a student management system and a mobile app for campus navigation etc. These projects have helped me to develop my skills in web and mobile development, database management and user experience design. These experiences have been preparing me for a successful career in the tech industry.",
      "The Question I have had for years 'What am I learning?' seems to have a answer now. My journey was filled with failures and lessons but it never left me behind. I was at my pace running, walking or stumbling towards my goal. As a graduate when I look back to my journey, I am grateful for every scolding, every judgement and every failure because that has shaped me into whatever and whoever I am today.",
    ],
  },
];


const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const socialImgs = [
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/nayma-amin-nishy-b1260532b/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  tags,
  abilities,
  logoIconsList,
  btItems,
  experienceCards,
  aboutCards,
  expLogos,
  socialImgs,
  skillStackIcons,
  techStackImgs,
  navLinks,
};
