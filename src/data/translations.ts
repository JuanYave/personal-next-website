/**
 * Bilingual content for Juan José Herrera Sierra's personal website
 * Contains Spanish and English translations for all site content
 */
import type { LocalizedContent } from "@/types/translations";

export const translations: LocalizedContent = {
  es: {
    hero: {
      subtitle: "Ingeniero backend sénior · IA aplicada",
      location: "Ubicación",
    },
    about: {
      title: "Sobre mí",
      content: [
        "Llevo más de 12 años desarrollando APIs y sistemas distribuidos con Python, Java y AWS. Desarrollo servidores MCP (Model Context Protocol) para conectar asistentes de IA con herramientas y datos de backend.",
        "En mi trabajo diario, elijo entre distintos modelos de IA y combino habilidades reutilizables según la tarea. Uso agentes para implementar cambios, depurar código y diseñar pruebas. Otros agentes revisan el código y comprueban que el resultado cumpla los requisitos originales.",
        "En Salesforce desarrollo herramientas de comunicación interna y sistemas de aprobación basados en eventos. Conecto Slack con aplicaciones empresariales mediante APIs REST, colas de mensajes y MuleSoft.",
        "Antes lideré a un equipo de ocho personas en la migración de un monolito de Django a microservicios. Implementé infraestructura como código con Terraform, incorporé observabilidad en producción y capacité al equipo en el uso de IA para pruebas y revisión de código.",
      ],
    },
    sections: {
      experience: "Experiencia",
      skills: "Habilidades clave",
      education: "Formación y certificaciones",
      certifications: "Certificaciones",
      languages: "Idiomas",
    },
    navLinks: [
      { href: "#sobre-mi", label: "Sobre mí" },
      { href: "#experiencia", label: "Experiencia" },
      { href: "#habilidades", label: "Habilidades" },
      { href: "#formacion", label: "Formación" },
    ],
    experiences: [
      {
        company: "Salesforce",
        role: "Senior Member of Technical Staff (SMTS)",
        period: "enero 2026 - Presente",
        location: "Ciudad de México",
        website: "salesforce.com",
        achievements: [
          "Entregué unas 14 mejoras pequeñas en un mes como parte del equipo de mantenimiento y estabilidad, usando desarrollo asistido por IA.",
          "Implementé componentes de Slack Block Kit para revisar etiquetas sugeridas por IA en transacciones bancarias. El equipo completó el prototipo en cinco días.",
          "Migré el envío delegado a la plataforma de bots de Slack en Python. La mayoría de los clientes de la aplicación anterior ya se incorporó a la nueva plataforma.",
          "Integré los flujos de trabajo de Slack con el sistema interno de aprobaciones para que los responsables de equipo pudieran autorizar a otras personas a publicar en su nombre.",
          "Implementé la carga histórica y la actualización periódica de métricas de canales de Slack en Amazon Aurora, con vistas materializadas de SQL que se actualizaban tras cada carga incremental.",
          "Desarrollé una API REST protegida con una clave de acceso que permitió iniciar aprobaciones fuera de Slack durante el piloto, reutilizando las colas de mensajes existentes.",
          "Incorporé dos tipos de aprobación de Workday mediante MuleSoft, uno para cambios de responsable y otro para gestión de usuarios.",
        ],
      },
      {
        company: "Yave",
        role: "Líder técnico",
        period: "mayo 2022 - diciembre 2025",
        location: "Ciudad de México",
        website: "yave.mx",
        achievements: [
          "Gestioné un equipo técnico de 8 personas en desarrollo backend y arquitectura de software.",
          "Dirigí el análisis de requisitos y la ejecución del plan de trabajo en JIRA, siempre alineado con el equipo de Producto.",
          "Estandaricé prácticas de desarrollo e implementé metodologías ágiles (Scrum, Kanban), logrando una mejora del 50% en tasas de completitud de tareas.",
          "Lideré exitosamente la migración de arquitectura monolítica a microservicios, integrando infraestructura como código (IaC) (Terraform, Docker) y herramientas de observabilidad (Sentry, Honeycomb).",
          "Desarrollé soluciones backend por medio de API REST y lógica de negocio en Python (Django, FastAPI).",
          "Optimicé el rendimiento mediante ajustes y estrategias de caché.",
          "Capacité al equipo para usar modelos de lenguaje (LLM) como ChatGPT y Claude para mejorar la productividad, calidad de código, cobertura de pruebas y procesos de revisión de código.",
          "Liderazgo técnico enfocado en calidad, productividad y trabajo en equipo efectivo.",
        ],
      },
      {
        company: "Yave",
        role: "Ingeniero de backend sénior | Líder de equipo",
        period: "septiembre 2017 - mayo 2022",
        location: "Ciudad de México",
        website: "yave.mx",
        achievements: [
          "Diseñé y desarrollé la plataforma principal de backend en Python (Django).",
          "Integré y administré el CRM de Salesforce, sincronizando datos entre la base de datos SQL (PostgreSQL) y Salesforce mediante API REST.",
          "Entregué iteraciones de backend críticas asegurando satisfacción de clientes internos y cumplimiento de los plazos previstos.",
          "Coordiné el alcance con el responsable del producto y la validación continua con usuarios clave.",
        ],
      },
      {
        company: "Oficina Coordinadora de Riesgos Asegurados (OCRA)",
        role: "Analista de Sistemas / Fullstack",
        period: "junio 2015 - septiembre 2017",
        location: "Ciudad de México",
        website: "ocra.com.mx",
        achievements: [
          "Desarrollé aplicaciones móviles multiplataforma usando Ionic Framework (Android/iOS), junto con una API REST optimizada en Java, aumentando la productividad general de cientos de usuarios.",
          "Implementé soluciones de inteligencia de negocios (BI) y reportes con Qlik Sense Cloud.",
          "Proporcioné mantenimiento y soporte continuo para sistemas Java y PHP existentes, logrando una mejora del 35% en tiempos de respuesta mediante optimización de código y consultas.",
        ],
      },
      {
        company: "TEED Tecnología Educativa",
        role: "Desarrollador de software",
        period: "junio 2013 - junio 2015",
        location: "Ciudad de México",
        website: "teed.com.mx",
        achievements: [
          "Desarrollé un LMS (sistema de gestión del aprendizaje) completo, liderando diseño de software, que fue utilizado por clientes como el Tecnológico de Monterrey, entre otros.",
          "Implementé una API REST para integrar el LMS (sistema de gestión del aprendizaje) con distintas aplicaciones web y móviles.",
          "Participé en el desarrollo de 'Teed Challenge' (Android/iOS), una aplicación multiplataforma para aprendizaje gamificado.",
          "Diseñé y desarrollé exitosamente distintas aplicaciones web y móviles, utilizando en cada una diversas tecnologías.",
        ],
      },
    ],
    skillsData: [
      {
        category: "Ingeniería de IA",
        items: ["Desarrollo de servidores MCP", "Selección de modelos de IA", "Habilidades de agentes", "Desarrollo con agentes", "Flujos multiagente", "ChatGPT", "Claude", "Gemini", "Cursor", "Windsurf"],
      },
      {
        category: "Nube y DevOps",
        items: [
          "Amazon Web Services (AppRunner, EC2, S3, Lambda, VPC)",
          "Docker",
          "Terraform (IaC)",
          "Kubernetes (K8s)",
          "GitHub Actions", "Gitflow"
        ],
      },
      {
        category: "Backend y lenguajes",
        items: [
          "Python (Django, FastAPI)",
          "Java (Spring, Hibernate)",
          "APIs REST", "GraphQL", "Arquitectura basada en eventos", "Colas de mensajes",
        ],
      },
      {
        category: "Observabilidad y pruebas",
        items: ["Sentry", "Honeycomb", "Pruebas automatizadas"],
      },
      {
        category: "Integraciones empresariales",
        items: ["Slack Platform", "Slack Block Kit", "MuleSoft", "Workday", "WQL"],
      },
      {
        category: "Datos y automatización",
        items: ["PostgreSQL", "Amazon Aurora", "SQL", "ETL (extracción, transformación y carga)", "Modelado de bases de datos", "Zapier", "n8n"],
      },
    ],
    certifications: [
      { name: "AWS Certified Cloud Practitioner" },
      { name: "Gamificación" },
      { name: "TOEFL" },
    ],
    educationData: [
      {
        title: "Maestría en Administración de Tecnologías de la Información",
        institution: "Tecnológico de Monterrey, Campus Ciudad de México",
        span: "2016 - 2018",
      },
      {
        title: "Especialidad en Administración de Proyectos (TI)",
        institution: "Tecnológico de Monterrey",
        span: "2017 - 2018",
      },
      {
        title: "Especialidad en Ingeniería de Software",
        institution: "Tecnológico de Monterrey",
        span: "2016 - 2017",
      },
      {
        title: "Ingeniero en Tecnologías Computacionales",
        institution: "Tecnológico de Monterrey",
        span: "2009 - 2013",
      },
    ],
    languagesData: [
      "Español (Nativo)",
      "Inglés (Profesional - FCE / TOEFL)",
      "Francés (Básico)",
    ],
    contactInfo: {
      email: "juanjhs@gmail.com",
      phone: "+5215540662920",
      linkedin: "https://www.linkedin.com/in/juan-jose-herrera-sierra",
      location: "Benito Juárez, Ciudad de México, México",
      github: "https://github.com/JuanYave",
    },
  },
  en: {
    hero: {
      subtitle: "Senior Backend Engineer · Applied AI",
      location: "Location",
    },
    about: {
      title: "About me",
      content: [
        "I’m a senior backend engineer with over 12 years of experience building APIs and distributed systems in Python and Java on AWS. I build Model Context Protocol (MCP) servers that connect AI assistants to backend tools and data.",
        "I use agent-driven development in my daily work. I choose from different AI models and combine reusable agent skills to implement changes, debug issues and design tests. Separate agents review the code and check the result against the original requirements.",
        "At Salesforce, I work as an individual contributor on internal communications and event-driven approvals, connecting Slack with enterprise systems through REST APIs, message queues and MuleSoft.",
        "Previously, I led an eight-person team through a migration from a Django monolith to microservices. My work spanned infrastructure as code with Terraform, production observability and coaching engineers on AI-assisted testing and code review.",
      ],
    },
    sections: {
      experience: "Experience",
      skills: "Key Skills",
      education: "Education & Certifications",
      certifications: "Certifications",
      languages: "Languages",
    },
    navLinks: [
      { href: "#sobre-mi", label: "About" },
      { href: "#experiencia", label: "Experience" },
      { href: "#habilidades", label: "Skills" },
      { href: "#formacion", label: "Education" },
    ],
    experiences: [
      {
        company: "Salesforce",
        role: "Senior Member of Technical Staff (SMTS)",
        period: "January 2026 - Present",
        location: "Mexico City",
        website: "salesforce.com",
        achievements: [
          "Shipped about 14 small enhancements in one month using AI-assisted development on the maintenance and stability team.",
          "Built Slack Block Kit components for reviewing AI-suggested bank transaction tags as part of a five-day prototype with Finance and Design.",
          "Migrated delegated messaging to the Python platform for Slack bots. Most customers of the legacy app have since joined the new platform.",
          "Connected Slack workflows to the internal approvals system so team leads could authorize colleagues to post on their behalf.",
          "Built historical and recurring data collection jobs for Slack channel metrics in Amazon Aurora, refreshing SQL materialized views after each incremental run.",
          "Built a REST API with API key authentication that let pilot applications submit approval requests outside Slack through the existing message queues.",
          "Added two Workday approval types through MuleSoft, covering manager transfers and user management.",
        ],
      },
      {
        company: "Yave",
        role: "Tech Lead",
        period: "May 2022 - December 2025",
        location: "Mexico City",
        website: "yave.mx",
        achievements: [
          "Managed a technical team of 8 people in backend development and software architecture.",
          "Led requirement analysis and roadmap execution in JIRA, always aligned with the Product team.",
          "Standardized development practices and implemented agile methodologies (Scrum, Kanban), leading to a 50% improvement in task completion rates.",
          "Successfully led migration from monolithic to microservices architecture, integrating Infrastructure as Code (IaC) (Terraform, Docker) and observability tools (Sentry, Honeycomb).",
          "Developed backend solutions through REST APIs and business logic in Python (Django, FastAPI).",
          "Implemented optimization, caching, and performance tuning strategies to maximize system performance.",
          "Trained the team to use language models such as ChatGPT and Claude to improve productivity, code quality, test coverage and code reviews.",
          "Technical leadership focused on quality, productivity, and effective teamwork.",
        ],
      },
      {
        company: "Yave",
        role: "Senior Backend Engineer | Squad Leader",
        period: "September 2017 - May 2022",
        location: "Mexico City",
        website: "yave.mx",
        achievements: [
          "Designed and developed the main backend platform in Python (Django).",
          "Integrated and managed Salesforce CRM (Customer Relationship Management), synchronizing data between the SQL database (PostgreSQL) and Salesforce using REST APIs.",
          "Delivered critical backend iterations ensuring internal customer satisfaction and roadmap deadline compliance.",
          "Coordinated scope with Product Owner and continuous validation with key users.",
        ],
      },
      {
        company: "Oficina Coordinadora de Riesgos Asegurados (OCRA)",
        role: "Systems Analyst / Fullstack",
        period: "June 2015 - September 2017",
        location: "Mexico City",
        website: "ocra.com.mx",
        achievements: [
          "Developed cross-platform mobile applications using Ionic Framework (Android/iOS), along with an optimized REST API in Java, boosting overall productivity of hundreds of users.",
          "Implemented Business Intelligence (BI) and reporting solutions with Qlik Sense Cloud.",
          "Provided maintenance and continuous support for existing Java and PHP systems, achieving 35% improvement in response times through code optimization and query tuning.",
        ],
      },
      {
        company: "TEED Tecnología Educativa",
        role: "Software Developer",
        period: "June 2013 - June 2015",
        location: "Mexico City",
        website: "teed.com.mx",
        achievements: [
          "Developed a complete LMS (Learning Management System), leading software design, which was used by clients such as Tecnológico de Monterrey, among others.",
          "Implemented a REST API to integrate the LMS (Learning Management System) with various web and mobile applications.",
          "Participated in the development of 'Teed Challenge' (Android/iOS), a cross-platform application for gamified learning.",
          "Successfully designed and developed various web and mobile applications, using diverse technologies in each one.",
        ],
      },
    ],
    skillsData: [
      {
        category: "AI Engineering",
        items: ["MCP server development", "AI model selection", "Agent skills", "Agent-driven development", "Multi-agent workflows", "ChatGPT", "Claude", "Gemini", "Cursor", "Windsurf"],
      },
      {
        category: "Cloud & DevOps",
        items: [
          "Amazon Web Services (AppRunner, EC2, S3, Lambda, VPC)",
          "Docker",
          "Terraform (IaC)",
          "Kubernetes (K8s)",
          "GitHub Actions", "Gitflow"
        ],
      },
      {
        category: "Backend & Languages",
        items: [
          "Python (Django, FastAPI)",
          "Java (Spring, Hibernate)",
          "REST APIs", "GraphQL", "Event-driven architecture", "Message queues",
        ],
      },
      {
        category: "Observability & Testing",
        items: ["Sentry", "Honeycomb", "Automated testing"],
      },
      {
        category: "Enterprise integrations",
        items: ["Slack Platform", "Slack Block Kit", "MuleSoft", "Workday", "WQL"],
      },
      {
        category: "Data & Automation",
        items: ["PostgreSQL", "Amazon Aurora", "SQL", "ETL (Extract, Transform, Load)", "Database modeling", "Zapier", "n8n"],
      },
    ],
    certifications: [
      { name: "AWS Certified Cloud Practitioner" },
      { name: "Gamification" },
      { name: "TOEFL" },
    ],
    educationData: [
      {
        title: "Master's in Information Technology Management",
        institution: "Tecnológico de Monterrey, Mexico City Campus",
        span: "2016 - 2018",
      },
      {
        title: "Postgraduate Specialization in Project Management (IT)",
        institution: "Tecnológico de Monterrey",
        span: "2017 - 2018",
      },
      {
        title: "Postgraduate Specialization in Software Engineering",
        institution: "Tecnológico de Monterrey",
        span: "2016 - 2017",
      },
      {
        title: "Bachelor of Engineering in Computer Technologies",
        institution: "Tecnológico de Monterrey",
        span: "2009 - 2013",
      },
    ],
    languagesData: [
      "Spanish (Native)",
      "English (Professional - FCE / TOEFL)",
      "French (Basic)",
    ],
    contactInfo: {
      email: "juanjhs@gmail.com",
      phone: "+5215540662920",
      linkedin: "https://www.linkedin.com/in/juan-jose-herrera-sierra",
      location: "Benito Juárez, Mexico City, Mexico",
      github: "https://github.com/JuanYave",
    },
  },
};
