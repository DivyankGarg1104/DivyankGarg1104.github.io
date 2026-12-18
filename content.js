/*
  ============================================================
  PORTFOLIO CONTENT
  ============================================================
  Everything you see on the site comes from this one file.
  To add a certificate, project or skill, copy an existing
  entry, paste it below, and change the text. Save, commit,
  push. GitHub Pages updates in a minute or two.

  Tips
  - Keep the commas between entries.
  - Leave a field as "" (empty) to hide it.
  - Put certificate images or PDFs in assets/certificates/
    and point to them with  image: "assets/certificates/x.jpg"
    or  file: "assets/certificates/x.pdf".
  - Set  hidden: true  on anything you want to keep here but
    not show yet.
  ============================================================
*/

window.PORTFOLIO = {
  profile: {
    name: "Divyank Garg",
    role: "Data & AI Engineer",
    headline:
      "I build data pipelines, analytics automation and LLM-powered workflows that turn messy data into decisions people can act on.",
    location: "Dehradun, India",
    coordinates: "30.32° N, 78.03° E",
    email: "reach.divyank@gmail.com",
    linkedin: "https://www.linkedin.com/in/divyankgarg",
    github: "https://github.com/DivyankGarg1104",
    photo: "assets/photo.jpg", // your portrait; hidden until the file exists
    resume: "assets/resume.pdf", // drop your resume PDF here, or set to "" to hide the button
    openTo: "Open to Data, Applied AI and ML engineering roles"
  },

  // Big numbers in the "Impact" section. Only real, verifiable figures.
  stats: [
    { value: 1.1, decimals: 1, suffix: "M", label: "Chicago crime records cleaned and modelled" },
    { value: 44, suffix: "", label: "Indian ports of tidal data analysed" },
    { value: 30, suffix: "%", label: "Less manual effort after digitising a workflow" },
    { value: 8.76, decimals: 2, suffix: "", label: "CGPA, B.Tech in CS (Big Data Analytics)" }
  ],

  about: {
    summary: [
      "I'm a Computer Science graduate with a specialisation in Big Data Analytics. For the past year I worked as a Decision Analytics Associate at ZS Associates, building Python validation frameworks, KPI anomaly detection, Power BI reporting and LLM-integrated pipelines for enterprise clients in healthcare, aviation and incentive compensation.",
      "Before that, internships at the Indian Institute of Remote Sensing (ISRO) and Survey of India got me working with geospatial and time-series data, which is still where a lot of my curiosity comes from.",
      "These days I'm most interested in applied AI: LLM-based systems, retrieval, intelligent automation and the data engineering that makes them reliable."
    ],
    philosophy:
      "Technology should be measured by the problems it solves, not by how complex the tools behind it are.",
    approach:
      "I start by understanding the actual problem, check my assumptions against the data, build something maintainable and then measure whether it made a difference.",
    vision:
      "To work where AI, data and software engineering meet, and turn new technology into practical, reliable systems that create measurable value.",
    mission: [
      "Build practical solutions to meaningful, real-world problems.",
      "Combine data engineering, machine learning and AI to improve decisions and automation.",
      "Keep strengthening my foundations in computer science, mathematics and software engineering.",
      "Build systems that are reliable, scalable, transparent and useful to the people using them.",
      "Stay curious, experiment with new tools, and turn what I learn into working code."
    ]
  },

  experience: [
    {
      role: "Decision Analytics Associate",
      org: "ZS Associates",
      location: "Pune, India",
      dates: "May 2025 to May 2026",
      type: "Full-time",
      summary:
        "Enterprise analytics, reporting automation, quality assurance and generative AI enablement.",
      highlight: { before: "~3 months", after: "~15 min", label: "Pfizer contest reporting, after LLM-to-SQL automation" },
      engagements: [
        {
          title: "LLM-integrated reporting automation",
          client: "Pfizer",
          points: [
            "Automated healthcare sales-contest reporting.",
            "Built a workflow where an LLM translated business rules into structured JSON and SQL.",
            "Ran the generated SQL against Amazon Redshift and processed KPIs in Python.",
            "Cut a reporting cycle of roughly three months down to about 15 minutes."
          ],
          tech: ["Python", "SQL", "Amazon Redshift", "LLM APIs", "JSON", "Prompt engineering"]
        },
        {
          title: "KPI analysis, anomaly detection and alerting",
          client: "United Airlines",
          points: [
            "Ran exploratory analysis on operational datasets.",
            "Built KPI anomaly detection with automated email alerts for proactive monitoring.",
            "Built and maintained Power BI dashboards, scheduled refreshes and pipeline health checks."
          ],
          tech: ["Python", "SQL", "Power BI", "EDA", "Anomaly detection"]
        },
        {
          title: "QA/QC automation",
          client: "Incentive Compensation",
          points: [
            "Built Python frameworks to validate large Excel and reporting datasets.",
            "Implemented row-level and schema-based comparison checks.",
            "Created reusable pivot, merge and hierarchy-mapping workflows that flag discrepancies automatically."
          ],
          tech: ["Python", "Pandas", "Excel", "Data validation"]
        },
        {
          title: "Generative AI enablement",
          client: "Knowledge Services",
          points: [
            "Tested and enabled an internal AI platform for analytics and reporting use cases.",
            "Engineered reusable prompts and AI workflows for report generation and summarisation.",
            "Evaluated LLM outputs with structured-output quality metrics and explored RAG-style prompting."
          ],
          tech: ["LLMs", "Prompt engineering", "RAG concepts", "LangChain", "Python"]
        }
      ]
    },
    {
      role: "Data Science Intern",
      org: "Indian Institute of Remote Sensing (IIRS), ISRO",
      location: "Dehradun, India",
      dates: "Jan 2023 to Mar 2023",
      type: "Internship",
      summary:
        "Geospatial and time-series incident data, aggregated to find spatial and temporal patterns.",
      points: [
        "Processed and aggregated large geospatial and time-series datasets.",
        "Built density heatmaps and Tableau dashboards to show where and when incidents cluster.",
        "This work later grew into my undergraduate capstone project."
      ],
      tech: ["Python", "Geospatial processing", "Time-series analysis", "Tableau"]
    },
    {
      role: "Data Analyst Intern",
      org: "Survey of India",
      location: "Dehradun, India",
      dates: "Dec 2022 to Jan 2023",
      type: "Internship",
      summary: "Tidal data analysis across 44 Indian ports.",
      points: [
        "Analysed tidal datasets for 44 Indian ports and worked on predicting tide timings, reaching around 90% precision.",
        "Partially digitised the existing workflow, reducing manual effort by about 30%."
      ],
      tech: ["Python", "Statistical analysis", "Data processing"]
    }
  ],

  projects: [
    {
      title: "CronHire",
      kind: "AI job-search platform, built with AI as my coding partner",
      dates: "2026",
      status: "Live",
      featured: true,
      tagline:
        "While job hunting myself, I was spending more time rewriting CVs, re-checking the same job boards and tracking applications in spreadsheets than actually applying. So I set out to build the tool I wished I had.",
      callout: {
        title: "Built with AI, learned by shipping",
        text: "I didn't write CronHire line by line on my own. I built it with AI coding assistants: I decided what the product should do, how it should work for users, and what to build next, and used AI to help write, test and fix the code. Along the way I learned how a real product goes from an idea to a live website: planning features, setting up a server, connecting a domain, handling security and shipping updates safely."
      },
      highlights: [
        { value: "19", label: "job boards and career sites in one place" },
        { value: "2", label: "sides on one platform: job seekers and recruiters" },
        { value: "Live", label: "at cronhire.com, with separate test and live versions" }
      ],
      sections: [
        {
          title: "Vision",
          text: "Job searching should be about finding the right role, not about repetitive admin. CronHire aims to be a helpful assistant that handles the searching and paperwork, so people can focus on applying and preparing."
        },
        {
          title: "Mission",
          list: [
            "Bring jobs from many sites into one place, without duplicates.",
            "Show how well each job matches a person's profile, and why.",
            "Help create a tailored CV and cover letter for a role.",
            "Keep track of every application in one place.",
            "Help recruiters find candidates who want to be found."
          ]
        },
        {
          title: "What it does",
          list: [
            "Collects job postings from 19 job boards and company career pages.",
            "Uses AI to explain job matches and draft tailored CVs and cover letters.",
            "Tracks applications from saved to interview to outcome.",
            "Has a separate recruiter side where employers can post jobs and find candidates."
          ]
        },
        {
          title: "What I learned",
          list: [
            "How to turn a personal problem into a product with clear features.",
            "How to work with AI tools effectively: giving clear instructions, reviewing what they produce and testing it.",
            "Putting a website live on a cloud server (Oracle Cloud) with Cloudflare for the domain and security.",
            "Keeping a test version and a live version, so changes are checked before users see them.",
            "Using AI models (LLM APIs) inside a product, with a simple backup when AI is unavailable."
          ]
        }
      ],
      stack: [
        { group: "Built with", items: ["Python", "FastAPI", "HTML, CSS & JavaScript"] },
        { group: "AI", items: ["AI coding assistants", "LLM APIs"] },
        { group: "Hosting", items: ["Oracle Cloud", "Cloudflare", "Docker"] },
        { group: "Workflow", items: ["GitHub", "Test and live environments"] }
      ],
      links: [{ label: "Visit cronhire.com", url: "https://cronhire.com" }]
    },
    {
      title: "Crime Analysis & Prediction System",
      kind: "Undergraduate capstone, team project",
      dates: "Jan 2024 to May 2024",
      status: "Completed",
      problem:
        "Crime records carry a lot of location and time information. Seeing the spatial and temporal patterns helps identify hotspots and supports data-driven analysis.",
      approach: [
        "Cleaned and feature-engineered about 1.1 million Chicago crime records (2018 to 2021) with Pandas.",
        "Mapped crime distribution with heatmaps and GIS visualisations in Folium and GeoPandas.",
        "Trained and compared Decision Tree, Random Forest and KNN classifiers in a Scikit-learn pipeline with one-hot encoding."
      ],
      outcome:
        "A Django web app with login and an interactive map, using the Random Forest model to predict crime type from date, time and location. Built as an academic predictive-analytics project.",
      tech: ["Python", "Pandas", "Scikit-learn", "Random Forest", "GeoPandas", "Folium", "Django"],
      links: []
    }  ],

  research: [
    {
      title: "Location Based Crime Analysis",
      kind: "Conference presentation",
      venue: "International Conference on AI for Industrial Revolution 5.0 (ICAIR-5.0)",
      host: "SRM Institute of Science and Technology, Kattankulathur. Organised by Melange Publications, Puducherry, with Cihan University, Duhok, Iraq.",
      date: "22 March 2024",
      summary:
        "Presented research on analysing crime patterns with location-based data and the analytical methods used to understand their spatial distribution and trends.",
      link: "",
      certificate: "assets/certificates/icair-conference.jpg"
    }
  ],

  // What you're learning right now. Update this as you go.
  learning: [
    "Retrieval-augmented generation pipelines",
    "LangGraph and agentic workflows",
    "LLM evaluation",
    "FastAPI and Docker for deployment"
  ],

  interests: [
    "Applied AI",
    "Generative AI and LLM applications",
    "Retrieval-augmented generation",
    "Agentic AI systems",
    "Machine learning and predictive analytics",
    "Data and analytics engineering",
    "AI-powered automation",
    "Responsible and reliable AI"
  ],

  /*
    Certificates
    - category: one of the names in certificateCategories
    - image:    preview shown on the card and in the viewer (assets/certificates/...)
    - file:     original PDF, opened with "Open PDF"     (assets/certificates/...)
    - verify:   public verification link
    - ids:      codes visitors can copy, e.g. [{ label: "Certificate no.", value: "123" }]
    Cards appear in the order listed here.
  */
  certificateCategories: ["Machine learning", "Data & analytics", "Cloud", "Geospatial", "Workshops & recognition"],

  certificates: [
    {
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "Stanford University & DeepLearning.AI",
      platform: "Coursera",
      date: "17 July 2024",
      detail: "Taught by Andrew Ng. Regression, classification and ML foundations.",
      category: "Machine learning",
      verify: "https://coursera.org/verify/ZLEZ8ZS8NDFA",
      image: "assets/certificates/coursera-supervised-ml.jpg",
      thumb: "assets/certificates/coursera-supervised-ml-thumb.jpg",
      file: "assets/certificates/coursera-supervised-ml.pdf"
    },
    {
      title: "Data Visualization with Tableau Specialization",
      issuer: "University of California, Davis",
      platform: "Coursera",
      date: "18 April 2023",
      detail: "Five-course specialization covering visual analytics, dashboard design, data storytelling and a capstone project.",
      category: "Data & analytics",
      verify: "https://coursera.org/verify/specialization/42UMNMRTC3AJ",
      image: "assets/certificates/coursera-tableau-specialization.jpg",
      thumb: "assets/certificates/coursera-tableau-specialization-thumb.jpg",
      file: "assets/certificates/coursera-tableau-specialization.pdf"
    },
    {
      title: "Geodata Processing using Python",
      issuer: "Indian Institute of Remote Sensing (IIRS), ISRO",
      platform: "",
      date: "11 March 2023",
      detail: "Online course, 13 hours 30 minutes, held 20 to 24 February 2023 through the IIRS Nodal Centre at SRM (School of Computing).",
      category: "Geospatial",
      verify: "https://certificate.iirs.gov.in",
      verifyNote: "Copy the certificate number or unique ID below and paste it on the IIRS validation site.",
      ids: [
        { label: "Certificate no.", value: "20231131756202" },
        { label: "Unique ID", value: "e9ff01ea5d9d14eb94986bd4e8e01d46" }
      ],
      image: "assets/certificates/iirs-geodata-python.jpg",
      thumb: "assets/certificates/iirs-geodata-python-thumb.jpg",
      file: "assets/certificates/iirs-geodata-python.pdf"
    },
    {
      title: "AWS Academy Graduate: Cloud Operations",
      issuer: "AWS Academy",
      platform: "Credly",
      date: "11 December 2022",
      detail: "40 hours.",
      category: "Cloud",
      verify: "https://www.credly.com/go/bF8Bl4vy",
      image: "assets/certificates/aws-cloud-operations.jpg",
      thumb: "assets/certificates/aws-cloud-operations-thumb.jpg",
      file: "assets/certificates/aws-cloud-operations.pdf"
    },
    {
      title: "AWS Academy Graduate: Machine Learning Foundations",
      issuer: "AWS Academy",
      platform: "Credly",
      date: "18 August 2022",
      detail: "20 hours.",
      category: "Machine learning",
      verify: "https://www.credly.com/go/lynuO1Jn",
      image: "assets/certificates/aws-ml-foundations.jpg",
      thumb: "assets/certificates/aws-ml-foundations-thumb.jpg",
      file: "assets/certificates/aws-ml-foundations.pdf"
    },
    {
      title: "Database Foundations",
      issuer: "Oracle Academy",
      platform: "",
      date: "27 March 2023",
      detail: "Award of course completion.",
      category: "Data & analytics",
      verify: "",
      image: "assets/certificates/oracle-database-foundations.jpg",
      thumb: "assets/certificates/oracle-database-foundations-thumb.jpg",
      file: ""
    },
    {
      title: "R Programming",
      issuer: "Johns Hopkins University",
      platform: "Coursera",
      date: "22 September 2022",
      detail: "Online non-credit course from the Department of Biostatistics, Johns Hopkins Bloomberg School of Public Health.",
      category: "Data & analytics",
      verify: "https://coursera.org/verify/DH7QCXXDT922",
      image: "assets/certificates/coursera-r-programming.jpg",
      thumb: "assets/certificates/coursera-r-programming-thumb.jpg",
      file: ""
    },
    {
      title: "Paper presentation: Location Based Crime Analysis",
      issuer: "ICAIR-5.0, Melange Publications with Cihan University",
      platform: "",
      date: "22 March 2024",
      detail: "International Conference on AI for Industrial Revolution 5.0, held at SRM, Kattankulathur.",
      category: "Workshops & recognition",
      verify: "",
      image: "assets/certificates/icair-conference.jpg",
      thumb: "assets/certificates/icair-conference-thumb.jpg",
      file: "assets/certificates/icair-conference.pdf"
    },
    {
      title: "Big Data Analytics with Hadoop",
      issuer: "SRM Institute of Science and Technology",
      platform: "",
      date: "29 to 30 September 2022",
      detail: "Two-day workshop run by the Department of Data Science and Business Systems, School of Computing.",
      category: "Workshops & recognition",
      verify: "",
      image: "assets/certificates/srm-hadoop-workshop.jpg",
      thumb: "assets/certificates/srm-hadoop-workshop-thumb.jpg",
      file: "assets/certificates/srm-hadoop-workshop.pdf"
    },
    {
      title: "Certificate of Appreciation",
      issuer: "SRM Directorate of Career Centre",
      platform: "",
      date: "",
      detail: "For support and contributions to the processes of the Directorate of Career Centre.",
      category: "Workshops & recognition",
      verify: "",
      image: "assets/certificates/srm-career-centre-appreciation.jpg",
      thumb: "assets/certificates/srm-career-centre-appreciation-thumb.jpg",
      file: "assets/certificates/srm-career-centre-appreciation.pdf"
    }
  ],

  /*
    Skills
    level: "core"      = used professionally
           "working"   = working knowledge
           "exploring" = exposure / currently learning
  */
  skills: [
    {
      group: "Programming & data",
      items: [
        ["Python", "core"], ["Pandas", "core"], ["NumPy", "core"], ["SQL", "core"],
        ["PySpark", "working"]
      ]
    },
    {
      group: "Machine learning",
      items: [
        ["Exploratory data analysis", "core"], ["Anomaly detection", "core"],
        ["Scikit-learn", "working"], ["Regression & classification", "working"],
        ["Model evaluation", "working"], ["NLP fundamentals", "exploring"]
      ]
    },
    {
      group: "Generative AI & LLMs",
      items: [
        ["LLM APIs", "core"], ["Prompt engineering", "core"],
        ["RAG", "working"], ["LangChain", "working"],
        ["LangGraph", "exploring"], ["LlamaIndex", "exploring"], ["AutoGen", "exploring"],
        ["FAISS", "exploring"], ["Pinecone", "exploring"], ["LangSmith", "exploring"],
        ["MCP", "exploring"]
      ]
    },
    {
      group: "Data engineering & cloud",
      items: [
        ["Amazon S3", "core"], ["Amazon Redshift", "core"], ["JSON", "core"],
        ["AWS SageMaker", "working"], ["PostgreSQL", "working"], ["REST APIs", "working"],
        ["Web scraping", "working"], ["Docker", "exploring"], ["Azure", "exploring"]
      ]
    },
    {
      group: "BI & visualisation",
      items: [
        ["Power BI", "core"], ["Excel", "core"], ["KPI reporting", "core"],
        ["Dashboard development", "core"], ["Tableau", "working"]
      ]
    },
    {
      group: "Software development",
      items: [
        ["Git", "core"], ["Jira", "core"], ["API integration", "core"],
        ["FastAPI", "working"], ["Django", "working"],
        ["OOP", "working"], ["Data structures & algorithms", "working"]
      ]
    }
  ],

  education: {
    degree: "B.Tech, Computer Science and Engineering (Big Data Analytics)",
    school: "SRM Institute of Science and Technology",
    place: "Kattankulathur, Chennai",
    dates: "2020 to 2024",
    score: "8.76",
    scoreOf: "10",
    scoreLabel: "CGPA",
    coursework: [
      {
        group: "AI & data science",
        items: [["Artificial Intelligence", "A+"], ["Machine Learning I", "B+"], ["Data Science", "B+"], ["Data Mining and Analytics", "A"], ["Big Data Visualization", "A"]]
      },
      {
        group: "Mathematics",
        items: [["Calculus and Linear Algebra", "O"], ["Advanced Calculus and Complex Analysis", "O"], ["Probability and Queueing Theory", "A"], ["Discrete Mathematics", "A"]]
      },
      {
        group: "Computer science",
        items: [["Programming for Problem Solving", "O"], ["Object Oriented Design and Programming", "O"], ["Data Structures and Algorithms", "A"], ["Operating Systems", "A+"], ["Database Management Systems", "A+"], ["Compiler Design", "A+"], ["Formal Language and Automata", "A+"], ["Computer Networks", "A"], ["Advanced Programming Practice", "A"], ["Design and Analysis of Algorithms", "B"]]
      }
    ]
  }
};
