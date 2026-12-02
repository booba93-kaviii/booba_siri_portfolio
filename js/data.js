/* ==========================================================
   EDIT YOUR CONTENT HERE. The whole website reads from this file.
   Leave a link as "" and its button shows "Coming soon".
   ========================================================== */
const DATA = {
  person: {
    name: "B. Boobasiri",
    tagline: "AI & Data Science Student | Aspiring Software Engineer | Technology Enthusiast",
    intro: [
      "I am a second-year B.Tech Artificial Intelligence and Data Science student at Velalar College of Engineering and Technology. I am passionate about programming, emerging technologies, and solving real-world problems through technology.",
      "I continuously work on improving my technical knowledge, problem-solving abilities, and communication skills while exploring opportunities to grow in the technology industry."
    ],
    photo: "assets/images/profile.jpg",
    resume: "assets/resume/Boobasiri_Resume.pdf",
    email: "boobasiri93@gmail.com",
    linkedin: "https://www.linkedin.com/in/boobasiri-b-baskaran-b853a9386",
    github: "https://github.com/booba93-kaviii",
    degree: "B.Tech Artificial Intelligence and Data Science",
    college: "Velalar College of Engineering and Technology",
    year: "Second Year",
    cgpa: "9.7",
    goal: "To become a skilled technology professional and secure a placement in a reputed technology company.",
    about: [
      "I study Artificial Intelligence and Data Science at Velalar College of Engineering and Technology, where I am building a strong base in programming, problem solving and data thinking.",
      "Outside the classroom I build small AI projects, practise aptitude and coding problems, and learn tools like SQL, Java, LLMs and RAG. My goal is to grow into a skilled technology professional and join a reputed technology company."
    ]
  },
  // Short intro video: put your file at assets/video/intro.mp4 (see README). Set src "" to hide it.
  video: { src: "assets/video/intro.mp4", poster: "assets/images/profile.jpg", captions: "" },
  contactForm: {
    // Free key from https://web3forms.com (see README, "Contact form")
    web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY"
  },
  // level: "Beginner" | "Intermediate" | "Advanced" | ""  (empty hides the bar)
  // learning: true shows a "Currently learning" badge
  skills: [
    { group: "Programming & Web", items: [
      { name: "C", level: "Intermediate" },
      { name: "Python", level: "Intermediate" },
      { name: "Java", level: "Beginner", learning: true },
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Intermediate" },
      { name: "JavaScript", level: "Beginner" }
    ]},
    { group: "Database", items: [
      { name: "SQL", level: "Beginner", learning: true }
    ]},
    { group: "Core Skills", items: [
      { name: "Problem Solving", level: "Intermediate" },
      { name: "Aptitude", level: "Beginner", learning: true },
      { name: "Communication Skills", level: "Intermediate" }
    ]}
  ],
  // image: "assets/images/projects/findmate.jpg" (leave "" for a plain placeholder)
  projects: [
    { title: "Findmate AI", image: "assets/images/projects/findmate.jpg",
      desc: "A centralized lost-and-found platform for reporting and recovering lost items within institutions, with user login and lost-and-found management features.",
      tech: ["Python", "Flask", "Flask-SQLAlchemy", "SQLite", "HTML", "CSS"], github: "https://github.com/booba93-kaviii/FINDMATE_AI", demo: "" },
    { title: "Uzhavan AI", image: "assets/images/projects/uzhavan.jpg",
      desc: "An AI-powered agricultural assistant offering accessible farming information through smartphone and voice-call support, with smart irrigation proposed using soil moisture sensors.",
      tech: ["Python", "Ollama", "Llama 3.2", "NLP", "IoT", "ESP32"], github: "", demo: "" },
    { title: "Smart Campus Energy Waste Monitor", image: "assets/images/projects/energy.jpg",
      desc: "A smart campus concept focused on monitoring and reducing unnecessary energy consumption.",
      tech: ["IoT", "Data Analysis", "Python"], github: "", demo: "" },
    { title: "NEXOVA: From Student to Skilled Professional", image: "assets/images/projects/nexova.jpg",
      desc: "A student-focused career guidance platform for year-wise learning, with coding resources, interactive activities, resume help and placement preparation.",
      tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/booba93-kaviii/NEXOVA", demo: "" }
  ],
  education: [
    { title: "B.Tech Artificial Intelligence and Data Science",
      place: "Velalar College of Engineering and Technology",
      period: "Currently pursuing, Second Year", note: "CGPA: 9.7",
      achievements: [] }   // e.g. ["Dean's List 2026"]
    // Add school education: { title:"Higher Secondary", place:"...", period:"2023", note:"", achievements:[] }
  ],
  // Put images in assets/images/certificates/
  certificates: [
    { name: "Introduction to Industry 4.0 and Industrial Internet of Things (Elite, 81%)", org: "NPTEL, IIT Kharagpur", date: "Jul-Oct 2026",
      image: "assets/images/certificates/nptel-iiot.jpg", link: "" },
    { name: "Python 3.4.3 Training (Score 95%)", org: "Spoken Tutorial IIT Bombay and EduPyramids", date: "22 October 2026",
      image: "assets/images/certificates/python-spoken-tutorial.jpg", link: "" },
    { name: "AI Hackathon, Neuroverse'26 (Participation)", org: "Yi-YUVA and ACM Student Chapter, KPR Institute of Engineering and Technology", date: "9 October 2026",
      image: "assets/images/certificates/neuroverse-ai-hackathon.jpg", link: "" },
    { name: "Project Presentation, Mirai'26 (Participation)", org: "IETE Student Forum, Kongu Engineering College", date: "19 September 2026",
      image: "assets/images/certificates/mirai-project-presentation.jpg", link: "" },
    { name: "Paper Presentation: The Physics of Human Body, Synergia'26", org: "Velalar College of Engineering and Technology", date: "12 February 2026",
      image: "assets/images/certificates/synergia-paper-presentation.jpg", link: "" },
    { name: "English Paper Presentation (Science Club, Phenmach)", org: "Velalar College of Engineering and Technology", date: "29 Oct to 1 Nov 2025",
      image: "assets/images/certificates/phenmach-paper-presentation.jpg", link: "" }
  ],
  // status: "Not Started" | "In Progress" | "Completed"; progress: 0-100 or null (hides bar)
  exploring: [
    { name: "Java Programming", status: "In Progress", progress: null },
    { name: "SQL and Database Management", status: "In Progress", progress: null },
    { name: "Data Structures and Algorithms", status: "In Progress", progress: null },
    { name: "Aptitude and Logical Reasoning", status: "In Progress", progress: null },
    { name: "Large Language Models (LLMs)", status: "In Progress", progress: null },
    { name: "Retrieval-Augmented Generation (RAG)", status: "In Progress", progress: null },
    { name: "Artificial Intelligence Tools", status: "In Progress", progress: null }
  ]
};
