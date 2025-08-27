export const mockData = {
  coreSkills: [
    "Java", "Spring Boot", "Microservices", "Spring Cloud", "RESTful APIs", 
    "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Azure", 
    "Jenkins", "Git", "Redis", "Apache Kafka", "Generative AI", "OpenAI API"
  ],
  
  skillCategories: [
    {
      name: "Programming & Frameworks",
      skills: [
        { name: "Java (8/11/17/21)", level: 95 },
        { name: "Spring Boot", level: 90 },
        { name: "Spring Cloud", level: 85 },
        { name: "Hibernate", level: 80 },
        { name: "JavaScript", level: 75 }
      ]
    },
    {
      name: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 85 },
        { name: "Docker", level: 90 },
        { name: "Kubernetes", level: 80 },
        { name: "Jenkins", level: 85 },
        { name: "Maven", level: 90 }
      ]
    },
    {
      name: "Databases",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 85 },
        { name: "Redis", level: 80 },
        { name: "Oracle", level: 70 }
      ]
    },
    {
      name: "AI & Architecture",
      skills: [
        { name: "Microservices", level: 95 },
        { name: "Generative AI", level: 75 },
        { name: "System Design", level: 90 },
        { name: "Apache Kafka", level: 80 },
        { name: "GraphQL", level: 70 }
      ]
    }
  ],

  experiences: [
    {
      id: 1,
      company: "Amdocs Private Ltd.",
      position: "Senior Software Architect",
      duration: "Dec 2014 - Present",
      location: "Pune, India",
      description: "Leading enterprise telecom solutions development with focus on microservices and AI integration",
      achievements: [
        "Led microservices transformation of monolithic telecom billing system, resulting in 40% improved scalability and 30% reduced deployment time",
        "Architected and developed 8+ Spring Boot microservices handling 10M+ daily transactions",
        "Integrated Generative AI capabilities for automated customer service responses, improving resolution time by 60%",
        "Mentored team of 12 developers in modern Java practices, Spring Boot, and cloud-native development",
        "Implemented CI/CD pipelines using Jenkins, Docker, and Kubernetes, reducing deployment errors by 85%"
      ],
      technologies: ["Java 11/17", "Spring Boot 2.7+", "Spring Cloud", "Microservices", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "Apache Kafka", "Generative AI APIs"]
    },
    {
      id: 2,
      company: "Survey Analytics Private Ltd.",
      position: "Senior Java Developer",
      duration: "Aug 2013 - Dec 2014",
      location: "Mumbai, India",
      description: "Full-stack development of mobile survey platform with offline capabilities",
      achievements: [
        "Developed SurveyPocket mobile application serving 50,000+ active users",
        "Implemented offline-first architecture with intelligent data synchronization",
        "Built RESTful backend APIs supporting both web and mobile clients",
        "Reduced data sync time by 70% through optimized caching mechanisms"
      ],
      technologies: ["Java 8", "Spring Framework", "Android Development", "SQLite", "RESTful Services"]
    },
    {
      id: 3,
      company: "4C PLUS (Internet) Pvt. Ltd.",
      position: "Software Engineer",
      duration: "Jul 2011 - Aug 2013",
      location: "Noida, India",
      description: "Android and Java development for media and news applications",
      achievements: [
        "Delivered 5+ Android applications for major news publications (TOI, Jagran, Eenadu)",
        "Built scalable backend services handling real-time news content management",
        "Implemented push notification system reaching 100K+ daily active users",
        "Developed offline content synchronization for news reading applications"
      ],
      technologies: ["Java", "Android SDK", "MySQL", "RESTful APIs", "JSON/XML Processing"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "AI-Powered Customer Service Platform",
      duration: "2023-2024",
      description: "Enterprise-grade customer service automation platform leveraging Generative AI",
      highlights: [
        "Integrated OpenAI GPT-4 and custom LLMs to automate 80% of customer queries",
        "Built intelligent routing system using Spring Boot microservices",
        "Achieved 90% customer satisfaction with AI-generated responses",
        "Reduced average response time from 4 hours to 15 minutes"
      ],
      technologies: ["Java 17", "Spring Boot 3.0", "OpenAI API", "PostgreSQL", "Redis", "Docker", "Kubernetes", "React"],
      impact: {
        automation: "80%",
        satisfaction: "90%",
        timeReduction: "85%"
      }
    },
    {
      id: 2,
      title: "Telecom Billing Microservices Platform",
      duration: "2020-2023",
      description: "Cloud-native billing system for telecom operations with high availability and scalability",
      highlights: [
        "Architected cloud-native billing system processing $50M+ monthly transactions",
        "Implemented event-driven architecture with 99.99% reliability",
        "Reduced system latency by 60% through microservices optimization",
        "Built comprehensive monitoring and alerting system"
      ],
      technologies: ["Java 11", "Spring Cloud", "AWS ECS", "PostgreSQL", "Apache Kafka", "Elasticsearch", "Prometheus", "Grafana"],
      impact: {
        transactions: "$50M+",
        reliability: "99.99%",
        latencyReduction: "60%"
      }
    },
    {
      id: 3,
      title: "Real-time Analytics Dashboard",
      duration: "2019-2020",
      description: "High-performance analytics platform for real-time business intelligence",
      highlights: [
        "Developed real-time data processing pipeline handling 1M+ events per minute",
        "Built interactive dashboards using modern web technologies",
        "Implemented predictive analytics using machine learning algorithms",
        "Created automated reporting system for business stakeholders"
      ],
      technologies: ["Java", "Spring Boot", "Apache Spark", "React", "MongoDB", "AWS", "D3.js", "Python"],
      impact: {
        events: "1M+/min",
        dashboards: "15+",
        automation: "95%"
      }
    }
  ],

  certifications: [
    {
      name: "AWS Solutions Architect - Associate",
      issuer: "Amazon Web Services",
      year: "Pursuing",
      status: "In Progress"
    },
    {
      name: "Oracle Certified Professional Java SE 11",
      issuer: "Oracle",
      year: "2022",
      status: "Certified"
    },
    {
      name: "Spring Professional Certification",
      issuer: "VMware",
      year: "2021",
      status: "Certified"
    }
  ],

  interests: [
    "Artificial Intelligence",
    "Cloud Architecture", 
    "DevOps",
    "Open Source",
    "Microservices",
    "Machine Learning",
    "System Design",
    "Team Leadership"
  ]
};