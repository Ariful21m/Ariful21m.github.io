/* =====================================================================
   PORTFOLIO CONTENT — this is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   How to update:
   • Change any text between quotes "like this".
   • To add an item (a paper, project, skill...), copy one { ... } block
     in that list, paste it after a comma, and change the text.
   • Leave a link as "" (empty) to hide its button.
   • Save, and the website updates (on GitHub Pages within ~1 minute).
   ===================================================================== */

window.PORTFOLIO = {
  name: "Ariful Islam",
  role: "Computer Science undergraduate & machine learning researcher",
  tagline: "I build deep learning systems for medical imaging and computer vision, curate datasets that bring AI to cultural heritage, and ship full-stack AI web apps.",
  location: "Dhaka, Bangladesh",
  email: "arif122.maa@gmail.com",
  phone: "01590060919",
  showPhone: true,                       // set to false to hide your phone number
  photo: "assets/photo.jpg",
  cv: "assets/Ariful_Islam_CV.pdf",      // set to "" to hide the Download CV button
  openTo: "Open to research assistantships, graduate admissions (MS/PhD), scholarships and ML / software engineering roles.",
  lastUpdated: "December 2026",

  links: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=C03B80IAAAAJ&hl=en" },
    { label: "ResearchGate",   url: "https://www.researchgate.net/profile/Ariful-Islam-213/research" },
    { label: "LinkedIn",       url: "https://linkedin.com/in/ariful-islam-366660291" },
    { label: "GitHub",         url: "https://github.com/Ariful21m" },
    { label: "Hugging Face",   url: "https://huggingface.co/Islamarif" }
  ],

  // Big numbers shown at the top
  figures: [
    { value: "3.94", label: "CGPA in BSc CSE (IUBAT)" },
    { value: "3",    label: "papers published, incl. 2 in Elsevier Q1" },
    { value: "2",    label: "first-author papers under review" },
    { value: "4",    label: "software & ML projects completed" }
  ],

  about: [
    "I am a final-year BSc student in Computer Science and Engineering at IUBAT (expected January 2027, CGPA 3.94) and an undergraduate research assistant in the Department of CSE.",
    "My research covers the reliability of medical imaging models — how segmentation networks lose accuracy, calibration and attribution stability under image corruption — multimodal AI that combines MRI with clinical data, and machine-learning-ready datasets of ancient and medieval coinage from Bengal and North-East India.",
    "Alongside research I build production-style web applications with Next.js, React, TypeScript and ASP.NET Core, including an AI learning platform with a retrieval-augmented tutor."
  ],

  interests: [
    "Medical image analysis",
    "Model robustness & calibration",
    "Explainable AI & attribution",
    "Multimodal learning (imaging + clinical)",
    "Computer vision for cultural heritage",
    "Numismatic dataset curation",
    "Retrieval-augmented generation (RAG)"
  ],

  // status: "Published" or "Under review"
  publications: [
    {
      title: "Failing Confidently: Corruption-Specific Degradation of Accuracy, Calibration, and Attribution Stability in Brain Tumour Segmentation Networks",
      venue: "Computerized Medical Imaging and Graphics (Elsevier, SCIE / Scopus Q1, IF 5.5)",
      type: "Journal", role: "First author", status: "Under review", year: "2026", link: ""
    },
    {
      title: "Bengal Sultanate numismatic dataset for machine learning based classification",
      venue: "Data in Brief (Elsevier, Scopus Q1)",
      type: "Journal", role: "First author", status: "Under review", year: "2026", link: ""
    },
    {
      title: "Ancient Bengal numismatic dataset of Vanga Janapada, Gauda, Samatata, and Harikela coinage",
      venue: "Data in Brief (Elsevier, Scopus Q1)",
      type: "Journal", role: "Second author", status: "Published", year: "2026",
      link: "https://doi.org/10.1016/j.dib.2026.113117"
    },
    {
      title: "A novel dataset for North Eastern Indian coin for machine learning based classification",
      venue: "Data in Brief (Elsevier, Scopus Q1)",
      type: "Journal", role: "Third author", status: "Published", year: "2026",
      link: "https://doi.org/10.1016/j.dib.2026.112813"
    },
    {
      title: "Integrating MRI and Clinical Features for Detection of Clinically Significant Prostate Cancer: A Multimodal AI Framework",
      venue: "IEEE Xplore (PECCII 2026)",
      type: "Conference", role: "Co-author", status: "Published", year: "2026",
      link: "https://doi.org/10.1109/PECCII70991.2026.11662068"
    }
  ],

  projects: [
    {
      name: "Heart Disease Expert System",
      status: "Deployed",
      text: "An interactive expert system that predicts heart disease risk with machine learning, deployed publicly on Hugging Face Spaces.",
      tags: ["Python", "Scikit-learn", "Hugging Face"],
      link: "https://huggingface.co/spaces/Islamarif/Heart_Disease_Expert_System",
      linkLabel: "Open live app"
    },
    {
      name: "Lumina — AI-based learning management system",
      status: "Completed",
      text: "An AI-driven LMS for software engineering courses with a course-grounded RAG tutor, adaptive learning paths, gamification and learning analytics.",
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Prisma", "SQLite", "Gemini API"],
      link: "", linkLabel: ""
    },
    {
      name: "Student Management System",
      status: "Completed",
      text: "An ASP.NET Core MVC application that replaces manual registers with digital batch-processing workflows, with strict Admin / Student role-based access control.",
      tags: ["ASP.NET Core MVC", "C#", ".NET", "SQL"],
      link: "", linkLabel: ""
    },
    {
      name: "Data analytics & ML case studies",
      status: "Completed",
      text: "Predictive modelling for agriculture, rental duration forecasting, NYC school test analysis, Netflix EDA and a student mental health SQL analysis.",
      tags: ["Pandas", "Scikit-learn", "SQL", "Matplotlib"],
      link: "", linkLabel: ""
    }
  ],

  experience: [
    {
      title: "Undergraduate Research Assistant",
      org: "Dept. of CSE, IUBAT · Dhaka",
      when: "Present",
      points: [
        "Research under the supervision of an Associate Professor on machine learning, deep learning and computer vision.",
        "Projects on AI for numismatics and heritage, and multimodal medical imaging frameworks."
      ]
    },
    {
      title: "Social Media Manager",
      org: "Upwork · Remote",
      when: "2020 – 2023",
      points: [
        "Managed more than 100 accounts for international clients.",
        "Ran content, engagement and growth strategy, mainly on Instagram and Twitter."
      ]
    }
  ],

  leadership: [
    { title: "Co-Founder & Executive Director", org: "Congenxa — Center for Intelligence, Knowledge and Innovation (CIKI) Lab" },
    { title: "Executive Member", org: "IUBAT Innovation and Entrepreneurship Center" },
    { title: "Campus Ambassador", org: "Researchmet, IUBAT" }
  ],

  education: [
    { when: "2027", degree: "BSc in Computer Science and Engineering", school: "International University of Business Agriculture and Technology (IUBAT), Dhaka · expected January 2027", result: "CGPA 3.94" },
    { when: "2021", degree: "Higher Secondary Certificate (Science)", school: "Gridkalindia Hazera Hasmat Degree College, Comilla Board", result: "GPA 5.00" },
    { when: "2019", degree: "Secondary School Certificate (Science)", school: "Ludhua M. M. High School, Comilla Board", result: "GPA 5.00" }
  ],

  skills: [
    { group: "Machine learning & AI", items: ["Deep learning", "Computer vision", "PyTorch", "TensorFlow", "Scikit-learn", "CNN / RNN / GANs", "Model calibration & attribution", "RAG systems"] },
    { group: "Programming", items: ["Python", "C", "C++", "C#", "TypeScript", "JavaScript", "PHP", "SQL", "HTML", "CSS"] },
    { group: "Web & frameworks", items: ["Next.js 16", "React 19", "Tailwind CSS v4", "ASP.NET Core MVC (.NET 6/7/8)", "Prisma", "Bootstrap 5"] },
    { group: "Data & databases", items: ["Pandas", "NumPy", "Matplotlib", "SQLite", "Relational databases", "Data structures & algorithms"] },
    { group: "Tools", items: ["Git", "Jupyter", "Visual Studio 2022", "Hugging Face Hub", "Google Gemini API", "MS Office"] }
  ],

  certifications: [
    "Associate Data Scientist Track — DataCamp",
    "Data Analyst Track — DataCamp",
    "Supervised Learning with Scikit-learn — DataCamp"
  ],

  activities: [
    "6th National Comdeca, Bangladesh Scouts (7 days, 2018)",
    "Member, Bangladesh Scouts",
    "Football, batch-wise intra-university tournaments",
    "E-sports player (PUBG Mobile)"
  ],

  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Conversational" }
  ]
};
