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
          "A developer with a background in both Information System Engineering and Business Administration.",
        paragraph1:
          "I am a Full-Stack Developer passionate about building modern and practical web applications.",
        paragraph2:
          "I hold a Bachelor's degree in Information  System Engineering, specializing in Software Application Development, from Syrian Virtual University.",
        paragraph3:
          "I also hold a Bachelor's degree in Business Administration from Tartous University. Combining these two fields helps me understand both technical requirements and business needs.",
        education: "Education",
        informationSystemEngineering: "Information System Engineering",
        businessAdministration: "Business Administration",
        syrianVirtualUniversity: "Syrian Virtual University",
        tartousUniversity: "Tartous University",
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
        watchDemo: "Watch Demo",

        items: [
          {
            title: "Travel Website",
            description:
              "Frontend project built with Next.js, TailwindCSS and Typescript. This Project supports English and German languages. ",
            image: "/images/travel.png",
            technologies: ["Next.js", "TailwindCSS", "Typescript"],
            liveUrl: "https://travel-website-pi-hazel.vercel.app/",
            githubUrl: "",
          },

          {
            title: "Emuphoria Website ",
            description:
              "Full-Stack multi page application developed with React ,Tailwind and Typescript in front-end and Node.js with express server in back-end in this website user can buy virtual products .This website has no deploy link.You can clone the Github repo below. This project supports English and German languages. ",
            image: "/images/euphoria-website.png",
            technologies: [
              "React.js",
              "Tailwind CSS",
              "Typescript",
              "Node.js",
              "Express",
            ],
            liveUrl: "",
            githubUrl: "https://github.com/mahayoub123/euphoria",
          },
          {
            title: "Employee Management System ",
            description:
              "A web application developed with React.js,Tailwind CSS,  MongoDB, Node.js and Express for managing employee data.This application has no deployed live version.",
            image: "/images/ems.png",
            technologies: [
              "React.js",
              "Tailwind CSS",
              "TypeScript",
              "MongoDB",
              "Node.js",
              "Express",
            ],
            liveUrl: "",
            githubUrl:
              "https://github.com/mahayoub123/employee-management-system",
          },
          {
            title: "Growsync Project",
            description:
              "Full-Stack multi page application developed with React.js, React Redux,Tailwind ,Typescript in front end and Node.js and Express in backend. This Project supports English and German languages. ",
            image: "/images/Growsync.png",
            technologies: [
              "React",
              "React Redux",
              "TailwindCSS",
              "Typescript",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://growsync-project.onrender.com/login",
            githubUrl: "",
          },
          {
            title: "Edu Platform ",
            description:
              "This project contains a CRUD application made with Node.JS and Express in back-end and Bootstrap in front-end, with ability to add courses and enroll to it in addition to other features you can discover if you visit the project from the link below. ",
            image: "/images/eduPlatform.PNG",
            technologies: ["Bootstrap", "Node.js", "Express"],
            liveUrl: " https://edu-platform-second-deploy.onrender.com/",
            githubUrl: "",
          },
          {
            title: "Express-Blog-Project ",
            description:
              "Full-Stack Multi Page Application with Node.JS and Express in addition to React, Tailwind CSS and TypeScript with animation.",
            image: "/images/Express-Blog-Project.PNG",
            technologies: [
              "React",
              "TypeScript",
              "Express",
              "Node.js",
              "Tailwind CSS",
            ],
            liveUrl: " https://express-blog-project-oiyv.onrender.com",
            githubUrl: "",
          },
          {
            title: "Social-Media-Website",
            description:
              "Full-Stack multi page application developed with React, Node and Tailwind CSS with Express server with ability to publish posts edit them and delete them, follow others and see what they post. ",
            image: "/images/media.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://social-media-website-ﬁfth-deploy.onrender.com/",
            githubUrl: "",
          },

          {
            title: "Real-Time -Website ",
            description:
              "Full-Stack multi page application developed with React, Node and Tailwind CSS with Express server with ability to chat with others.",
            image: "/images/realtime.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://realtime-chat-app-deploy.onrender.com/",
            githubUrl: "",
          },

          {
            title: "My Video-Website ",
            description:
              "Full-Stack multi page application developed with React, Node and Tailwind CSS with Express server",
            image: "/images/website.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://my-video-website-deploy.onrender.com",
            githubUrl: "",
          },
          {
            title: "Style loom-Website ",
            description:
              "Multi page application made by react, tailwind ,redux and typescript with animation and dark/light mode",
            image: "/images/loom.png",
            technologies: ["React", "Typescript", "TailwindCSS"],
            liveUrl: " https://nimble-entremet-efb8f5.netlify.app/",
            githubUrl: "",
          },

          {
            title: "Banking Company Website",
            description:
              "Multi page application made by react, tailwind ,redux and typescrip",
            image: "/images/company.PNG",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://banking-company-website-apvj.vercel.app/",
            githubUrl: "",
          },
          {
            title: "NFT Website",
            description:
              "Multi page application made by react, tailwind ,redux and typescript",
            image: "/images/nft.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: " https://nft-website-io2j.vercel.app/",
            githubUrl: "",
          },

          {
            title: "NexGen",
            description:
              "Multi page application made by react, tailwind ,redux and typescript",
            image: "/images/nexgen.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://nex-gen-website-7y2n.vercel.app/",
            githubUrl: "",
          },
          {
            title: "Health Website",
            description:
              "Multi page application made by react, tailwind ,redux and typescript",
            image: "/images/health website.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://health-website-6zwj.vercel.app/",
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
            title: "Information System Engineering",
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
        region: "Tartous Syria",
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
          "Ich habe einen Bachelorabschluss in Informatik mit Schwerpunkt Software Application Development an der Syrische Virtuelle Universität erworben.",
        paragraph3:
          "Außerdem habe ich einen Bachelorabschluss in Betriebswirtschaftslehre an der Universität Tartous erworben. Die Kombination beider Fachrichtungen hilft mir, sowohl technische Anforderungen als auch geschäftliche Bedürfnisse zu verstehen.",
        education: "Bildung",
        informationSystemEngineering: "Informatik",
        businessAdministration: "Betriebswirtschaftslehre",
        syrianVirtualUniversity: "Syrische Virtuelle Universität",
        tartousUniversity: "Universität Tartous",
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
        watchDemo: "Video ansehen",

        items: [
          {
            title: "Reise-Website",
            description:
              "Frontend-Projekt entwickelt mit Next.js, TailwindCSS und TypeScript. Dieses Projekt unterstützt die Sprachen Englisch und Deutsch. ",
            image: "/images/travel.png",
            technologies: ["Next.js", "TailwindCSS", "TypeScript"],
            liveUrl: "https://travel-website-pi-hazel.vercel.app/",
            githubUrl: "",
          },

          {
            title: "Emuphoria Website ",
            description:
              "Full-Stack-Multi-Page-Anwendung, entwickelt mit React, Tailwind und TypeScript im Frontend sowie Node.js mit einem Express-Server im Backend. Auf dieser Website können Nutzer virtuelle Produkte kaufen. Für die Website gibt es keinen Live-Link. Sie können das unten stehende GitHub-Repository klonen. Dieses Projekt unterstützt die Sprachen Englisch und Deutsch",
            image: "/images/euphoria-website.png",
            technologies: [
              "React.js",
              "Tailwind CSS",
              "Typescript",
              "Node.js",
              "Express",
            ],
            liveUrl: "",
            githubUrl: "https://github.com/mahayoub123/euphoria",
          },

          {
            title: "Mitarbeiterverwaltungssystem ",
            description:
              "Eine Webanwendung entwickelt mit React.js, Tailwind CSS, MongoDB, Node.js und Express zur Verwaltung von Mitarbeiterdaten Die Anwendung hat keine bereitgestellte Live-Version.",
            image: "/images/ems.png",
            technologies: [
              "React.js",
              "Tailwind CSS",
              "TypeScript",
              "MongoDB",
              "Node.js",
              "Express",
            ],
            liveUrl: "",
            githubUrl:
              "https://github.com/mahayoub123/employee-management-system",
          },
          {
            title: "Growsync Projekt ",
            description:
              "Mehrseitige Full-Stack-Anwendung, entwickelt mit React.js, React Redux, Tailwind CSS und TypeScript im Front-End sowie Node.js und Express im Back-End. Das Projekt unterstützt die Sprachen Englisch und Deutsch. ",
            image: "/images/Growsync.png",
            technologies: [
              "React",
              "React Redux",
              "TailwindCSS",
              "Typescript",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://growsync-project.onrender.com/login",
            githubUrl: "",
          },
          {
            title: "Bildungsplattform",
            description:
              "Dieses Projekt umfasst eine CRUD-Anwendung, die im Back-End mit Node.js und Express und im Front-End mit Bootstrap entwickelt wurde. Es ermöglicht das Hinzufügen von Kursen und die Anmeldung zu diesen sowie weitere Funktionen, die Sie entdecken können, wenn Sie das Projekt über den untenstehenden Link besuchen. ",
            image: "/images/eduPlatform.PNG",
            technologies: ["Bootstrap", "Node.js", "Express"],
            liveUrl: " https://edu-platform-second-deploy.onrender.com/",
            githubUrl: "",
          },
          {
            title: "Express-Blog-Projekt ",
            description:
              "Mehrseitige Full-Stack-Anwendung mit Node.js und Express sowie React, Tailwind CSS und TypeScript, inklusive Animationen.",
            image: "/images/Express-Blog-Project.PNG",
            technologies: [
              "React",
              "TypeScript",
              "Express",
              "Node.js",
              "Tailwind CSS",
            ],
            liveUrl: " https://express-blog-project-oiyv.onrender.com",
            githubUrl: "",
          },
          {
            title: "Social-Media-Website",
            description:
              "Mehrseitige Full-Stack-Anwendung, entwickelt mit React, Node.js und Tailwind CSS sowie einem Express-Server, mit der Möglichkeit, Beiträge zu veröﬀentlichen, zu bearbeiten und zu löschen, anderen Nutzern zu folgen und deren Beiträge zu sehen. ",
            image: "/images/media.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://social-media-website-ﬁfth-deploy.onrender.com/",
            githubUrl: "",
          },

          {
            title: "Echtzeit-Website ",
            description:
              "Mehrseitige Full-Stack-Anwendung, entwickelt mit React, Node.js und Tailwind CSS sowie einem Express-Server, mit der Möglichkeit, in Echtzeit mit anderen Nutzern zu chatten. ",
            image: "/images/realtime.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://realtime-chat-app-deploy.onrender.com/",
            githubUrl: "",
          },

          {
            title: "Meine Video-Website ",
            description:
              "Mehrseitige Full-Stack-Anwendung, entwickelt mit React, Node.js und Tailwind CSS sowie einem Express-Server.",
            image: "/images/website.png",
            technologies: [
              "React",
              "Typescript",
              "TailwindCSS",
              "Node.js",
              "Express",
            ],
            liveUrl: "https://my-video-website-deploy.onrender.com",
            githubUrl: "",
          },
          {
            title: "Style loom-Website ",
            description:
              "Mehrseitige Anwendung, entwickelt mit React, Tailwind CSS, Redux und TypeScript, inklusive Animationen sowie Darkund Light-Mode. ",
            image: "/images/loom.png",
            technologies: ["React", "Typescript", "TailwindCSS"],
            liveUrl: " https://nimble-entremet-efb8f5.netlify.app/",
            githubUrl: "",
          },

          {
            title: "Website eines Bankunternehmens ",
            description:
              "Mehrseitige Anwendung, entwickelt mit React, Tailwind CSS, Redux und TypeScript",
            image: "/images/company.PNG",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://banking-company-website-apvj.vercel.app/",
            githubUrl: "",
          },
          {
            title: "NFT Website",
            description:
              "Mehrseitige Anwendung, entwickelt mit React, Tailwind CSS, Redux und TypeScript",
            image: "/images/nft.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: " https://nft-website-io2j.vercel.app/",
            githubUrl: "",
          },

          {
            title: "NexGen",
            description:
              "Mehrseitige Anwendung, entwickelt mit React, Tailwind CSS, Redux und TypeScript",
            image: "/images/nexgen.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://nex-gen-website-7y2n.vercel.app/",
            githubUrl: "",
          },
          {
            title: "Gesundheits Website",
            description:
              "Mehrseitige Anwendung, entwickelt mit React, Tailwind CSS, Redux und TypeScript",
            image: "/images/health website.png",
            technologies: ["React", "Redux", "Typescript", "TailwindCSS"],
            liveUrl: "https://health-website-6zwj.vercel.app/",
            githubUrl: "",
          },
        ],
      },

      experience: {
        eyebrow: "MEIN WERDEGANG",
        title: "Bildung und Erfahrung",
        description:
          "Mein akademischer Hintergrund und meine praktische Erfahrung in der Webentwicklung.",
        education: "Bildung",
        projects: "Praktische Erfahrung",

        degrees: [
          {
            title: "Informatik",
            university: "Syrische Virtuelle Universität",
            description:
              "Bachelorabschluss mit Schwerpunkt Softwareentwicklung.",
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
        region: "Tartous Syrien",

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
