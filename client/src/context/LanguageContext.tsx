import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "de";

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      services: "Services",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },

    footer: {
      description:
        "Building modern digital experiences through creative thinking and clean code.",
      rights: "All rights reserved.",
      madeWith: "Made with",
    },

    sections: {
      hero: {
        greeting: "Hello, I'm",
        name: "Mahmoud Ayoub",
        role: "Full-Stack Developer",
        description:
          "I build modern, responsive and user-friendly web applications using modern technologies.",
        viewProjects: "View My Projects",
        contactMe: "Contact Me",
      },

      about: {
        eyebrow: "ABOUT ME",
        title: "Who Am I?",
        description:
          "A developer with a background in both Information Engineering and Business Administration.",
        paragraph1:
          "I am a Full-Stack Developer passionate about building modern and practical web applications.",
        paragraph2:
          "I hold a Bachelor's degree in Information Engineering, specializing in Software Application Development, from Syrian Virtual University.",
        paragraph3:
          "I also hold a Bachelor's degree in Business Administration from Tartous University. Combining these two fields helps me understand both technical requirements and business needs.",
        education: "Education",
      },

      skills: {
        eyebrow: "MY EXPERTISE",
        title: "Technical Skills",
        description:
          "Technologies and tools I use to develop modern web applications.",
        categories: {
          frontend: "Frontend Development",
          backend: "Backend Development",
          programming: "Programming Languages",
        },
      },

      services: {
        eyebrow: "WHAT I DO",
        title: "My Services",
        description:
          "I focus on creating reliable, responsive and user-friendly web solutions.",
        items: [
          {
            title: "Frontend Development",
            description:
              "Building interactive and responsive user interfaces using React, TypeScript and modern frontend technologies.",
          },
          {
            title: "Backend Development",
            description:
              "Developing server-side applications, REST APIs and backend functionality using Node.js and Express.",
          },
          {
            title: "Responsive Design",
            description:
              "Creating websites that provide a consistent experience across desktop, tablet and mobile devices.",
          },
          {
            title: "UI Implementation",
            description:
              "Turning design concepts into clean, reusable and maintainable frontend components.",
          },
        ],
      },

      projects: {
        eyebrow: "MY WORK",
        title: "Featured Projects",
        description:
          "Here are some of the projects I have developed using modern web technologies.",
        livePreview: "Live Preview",
        github: "GitHub",

        items: [
          {
            title: "Educational Platform",
            description:
              "A full-stack educational platform built with React, TypeScript, Node.js and Express.",
            image: "/images/education-preview.jpg",
            technologies: ["React", "TypeScript", "Node.js", "Express"],
            liveUrl: "",
            githubUrl: "",
          },
          {
            title: "Euphoria E-commerce",
            description:
              "A modern e-commerce website with product pages, authentication and responsive design.",
            image: "/images/euphoria-preview.jpg",
            technologies: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
            liveUrl: "",
            githubUrl: "",
          },
          {
            title: "Social Media Website",
            description:
              "A social media application with a modern interface and interactive features.",
            image: "/images/social-preview.jpg",
            technologies: ["React", "JavaScript", "CSS"],
            liveUrl: "",
            githubUrl: "",
          },
        ],
      },

      experience: {
        eyebrow: "MY JOURNEY",
        title: "Education & Experience",
        description:
          "My academic background and practical experience in web development.",
        education: "Education",
        projects: "Practical Experience",

        degrees: [
          {
            title: "Information Engineering",
            university: "Syrian Virtual University",
            description:
              "Bachelor's degree specializing in Software Application Development.",
          },
          {
            title: "Business Administration",
            university: "Tartous University",
            description:
              "Bachelor's degree focusing on business and management principles.",
          },
        ],

        practical:
          "I have developed several personal web projects, gaining practical experience in frontend and backend development, API integration and responsive user interfaces.",
      },

      contact: {
        eyebrow: "GET IN TOUCH",
        title: "Let's Work Together",
        description:
          "Have a project or an opportunity in mind? Feel free to get in touch.",

        email: "Email",
        location: "Location",

        form: {
          name: "Your Name",
          email: "Your Email",
          subject: "Subject",
          message: "Your Message",
          send: "Send Message",
          sending: "Sending...",
        },
      },
    },
  },

  de: {
    nav: {
      home: "Startseite",
      about: "Über mich",
      skills: "Fähigkeiten",
      services: "Dienstleistungen",
      projects: "Projekte",
      experience: "Erfahrung",
      contact: "Kontakt",
    },

    footer: {
      description:
        "Ich entwickle moderne digitale Erlebnisse mit kreativem Denken und sauberem Code.",
      rights: "Alle Rechte vorbehalten.",
      madeWith: "Erstellt mit",
    },

    sections: {
      hero: {
        greeting: "Hallo, ich bin",
        name: "Mahmoud Ayoub",
        role: "Full-Stack-Entwickler",
        description:
          "Ich entwickle moderne, responsive und benutzerfreundliche Webanwendungen mit aktuellen Technologien.",
        viewProjects: "Meine Projekte ansehen",
        contactMe: "Kontakt aufnehmen",
      },

      about: {
        eyebrow: "ÜBER MICH",
        title: "Wer bin ich?",
        description:
          "Ein Entwickler mit akademischem Hintergrund in Informatik und Betriebswirtschaft.",
        paragraph1:
          "Ich bin Full-Stack-Entwickler und interessiere mich besonders für die Entwicklung moderner und praktischer Webanwendungen.",
        paragraph2:
          "Ich habe einen Bachelorabschluss in Information Engineering mit Schwerpunkt Software Application Development an der Syrian Virtual University erworben.",
        paragraph3:
          "Außerdem habe ich einen Bachelorabschluss in Betriebswirtschaftslehre an der Universität Tartous erworben. Die Kombination beider Fachrichtungen hilft mir, sowohl technische Anforderungen als auch geschäftliche Bedürfnisse zu verstehen.",
        education: "Ausbildung",
      },

      skills: {
        eyebrow: "MEINE KENNTNISSE",
        title: "Technische Fähigkeiten",
        description:
          "Technologien und Werkzeuge, die ich zur Entwicklung moderner Webanwendungen verwende.",
        categories: {
          frontend: "Frontend-Entwicklung",
          backend: "Backend-Entwicklung",
          programming: "Programmiersprachen",
        },
      },

      services: {
        eyebrow: "WAS ICH MACHE",
        title: "Meine Dienstleistungen",
        description:
          "Ich konzentriere mich auf zuverlässige, responsive und benutzerfreundliche Weblösungen.",
        items: [
          {
            title: "Frontend-Entwicklung",
            description:
              "Entwicklung interaktiver und responsiver Benutzeroberflächen mit React, TypeScript und modernen Frontend-Technologien.",
          },
          {
            title: "Backend-Entwicklung",
            description:
              "Entwicklung serverseitiger Anwendungen, REST-APIs und Backend-Funktionen mit Node.js und Express.",
          },
          {
            title: "Responsives Design",
            description:
              "Entwicklung von Websites, die auf Desktop-Computern, Tablets und Smartphones eine einheitliche Benutzererfahrung bieten.",
          },
          {
            title: "UI-Implementierung",
            description:
              "Umsetzung von Designkonzepten in saubere, wiederverwendbare und wartbare Frontend-Komponenten.",
          },
        ],
      },

      projects: {
        eyebrow: "MEINE ARBEITEN",
        title: "Ausgewählte Projekte",
        description:
          "Hier finden Sie einige Projekte, die ich mit modernen Webtechnologien entwickelt habe.",
        livePreview: "Website ansehen",
        github: "GitHub",

        items: [
          {
            title: "Bildungsplattform",
            description:
              "Eine Full-Stack-Bildungsplattform, entwickelt mit React, TypeScript, Node.js und Express.",
            image: "/images/education-preview.jpg",
            technologies: ["React", "TypeScript", "Node.js", "Express"],
            liveUrl: "",
            githubUrl: "",
          },
          {
            title: "Euphoria E-Commerce",
            description:
              "Eine moderne E-Commerce-Website mit Produktseiten, Authentifizierung und responsivem Design.",
            image: "/images/euphoria-preview.jpg",
            technologies: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
            liveUrl: "",
            githubUrl: "",
          },
          {
            title: "Social-Media-Website",
            description:
              "Eine Social-Media-Anwendung mit einer modernen Benutzeroberfläche und interaktiven Funktionen.",
            image: "/images/social-preview.jpg",
            technologies: ["React", "JavaScript", "CSS"],
            liveUrl: "",
            githubUrl: "",
          },
        ],
      },

      experience: {
        eyebrow: "MEIN WERDEGANG",
        title: "Ausbildung und Erfahrung",
        description:
          "Mein akademischer Hintergrund und meine praktische Erfahrung in der Webentwicklung.",
        education: "Ausbildung",
        projects: "Praktische Erfahrung",

        degrees: [
          {
            title: "Information Engineering",
            university: "Syrian Virtual University",
            description:
              "Bachelorabschluss mit Schwerpunkt Software Application Development.",
          },
          {
            title: "Betriebswirtschaftslehre",
            university: "Universität Tartous",
            description:
              "Bachelorabschluss mit Schwerpunkt Wirtschaft und Management.",
          },
        ],

        practical:
          "Ich habe mehrere persönliche Webprojekte entwickelt und dabei praktische Erfahrungen in der Frontend- und Backend-Entwicklung, API-Integration und Erstellung responsiver Benutzeroberflächen gesammelt.",
      },

      contact: {
        eyebrow: "KONTAKT",
        title: "Lassen Sie uns zusammenarbeiten",
        description:
          "Haben Sie ein Projekt oder eine interessante Möglichkeit? Kontaktieren Sie mich gerne.",

        email: "E-Mail",
        location: "Standort",

        form: {
          name: "Ihr Name",
          email: "Ihre E-Mail-Adresse",
          subject: "Betreff",
          message: "Ihre Nachricht",
          send: "Nachricht senden",
          sending: "Wird gesendet...",
        },
      },
    },
  },
};

export type TranslationData = typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationData;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("language");

    return savedLanguage === "de" ? "de" : "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
};
