import certificate1 from './Screenshot 2026-01-14 154952.png'
/* ===============================
   DATA CONFIGURATION
================================ */

/* ---- Skills with High-Quality SVG Logos ---- */
const SKILLS = [
  /* ---- Frontend ---- */
  {
    name: "HTML",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Bootstrap",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },

  /* ---- Programming Languages ---- */
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "C",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  },
  {
    name: "PHP",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  {
    name: "R",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
  },

  /* ---- Data & Analysis ---- */
  {
    name: "NumPy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
  {
    name: "Pandas",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  {
    name: "Matplotlib",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
  },
  {
    name: "Seaborn",
    logo: "https://raw.githubusercontent.com/mwaskom/seaborn/master/doc/_static/logo-mark-lightbg.svg",
  },
  {
    name: "MS Excel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  },

  /* ---- Tools & Workflow ---- */
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "VS Code",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  },
  {
    name: "npm",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  {
    name: "Figma",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },

  /* ---- Backend / Database Basics ---- */
  {
    name: "MySQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "REST API",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },

  /* ---- Deployment ---- */
  {
    name: "Netlify",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
  },
  {
    name: "Vercel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
];


/* ---- Experience ---- */
const EXPERIENCE = [
  {
    role: "Frontend Developer",
    company: "Personal Projects",
    duration: "2023 – Present",
    description:
      "Building clean, responsive, and accessible web interfaces using React and Tailwind CSS.",
  },
  {
    role: "B.Sc. Computer Science Student",
    company: "University Education",
    duration: "2022 – 2025",
    description:
      "Studying computer science fundamentals, data structures, and modern web technologies.",
  },
];

/* ---- Projects ---- */
const PROJECTS = [
  {
    title: "Personal Portfolio",
    description:
      "A classic personal portfolio showcasing skills, experience, and projects.",
    tech: "React • Tailwind CSS",
  },
  {
    title: "Job Listing UI",
    description:
      "A clean job listing interface inspired by real-world platforms.",
    tech: "HTML • CSS • JavaScript",
  },
  {
    title: "Event Management System",
    description:
      "Web system to manage events, catering, and venue planning.",
    tech: "HTML • CSS • JavaScript • Bootstrap",
  },
];

/* ===============================
   MAIN CONTENT COMPONENT
================================ */

const Content=()=> {
  return (
    <>
      <Skills />
      <Certifications/>
      <Experience />
      <Projects />
    </>
  );
}

/* ===============================
   SKILLS SECTION (WITH LOGOS)
================================ */

const Skills = () => (
  <section id="skills" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader
        title="Skills"
        subtitle="Technologies I use to build modern, scalable web applications."
      />

      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8">
        {SKILLS.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-4 p-6 border border-gray-200 rounded-xl hover:shadow-md transition"
          >
            <img
              src={skill.logo}
              alt={skill.name}
              className="w-10 h-10 object-contain"
            />
            <span className="text-lg font-medium text-gray-800">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ===============================
   EXPERIENCE SECTION
================================ */

const Experience = () => (
  <section id="experience" className="py-24 bg-gray-50">
    <div className="max-w-5xl mx-auto px-6">
      <SectionHeader
        title="Experience"
        subtitle="My academic background and practical development experience."
      />

      <div className="mt-12 space-y-8">
        {EXPERIENCE.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-semibold text-gray-900">
                {item.role}
              </h3>
              <span className="text-sm text-gray-500">
                {item.duration}
              </span>
            </div>

            <p className="text-gray-600 mt-1">
              {item.company}
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ===============================
   PROJECTS SECTION
================================ */

const Projects = () => (
  <section id="projects" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader
        title="Projects"
        subtitle="Selected projects that highlight my skills and learning journey."
      />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div
            key={project.title}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-900">
              {project.title}
            </h3>

            <p className="text-gray-600 mt-3 leading-relaxed">
              {project.description}
            </p>

            <p className="text-sm text-blue-600 mt-4">
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ===============================
   SECTION HEADER (REUSABLE)
================================ */

const SectionHeader = ({ title, subtitle }) => (
  <>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      {title}
    </h2>
    <p className="text-gray-600 mt-3 max-w-2xl">
      {subtitle}
    </p>
  </>
)
  //======================
  //  cetticiate section
  //=====================
  const CERTIFICATIONS = [
  {
    title: "Al Code Explainer",
    issuer: "Online Learning Platform",
    date: "23 DECEMBER 2025",
    image:certificate1
  },
  {
    title: "React.js Essentials",
    issuer: "Professional Training Institute",
    date: "2024",
    image: "https://bhosalesayali.wordpress.com/wp-content/uploads/2018/03/sayali_bhosale_reactjs-certificate1.jpg",
  },
  {
    title: "Python for Data Analysis",
    issuer: "Certified Online Program",
    date: "2023",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQGTYk8Dd45yfQ/feedshare-shrink_800/feedshare-shrink_800/0/1723141046758?e=2147483647&v=beta&t=31eLxqvwiq_MxxmT5I5uIDqjWkKCuuflXQ-4_D0gNbs",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Certifications"
          subtitle="Certificates that reflect my learning, practice, and continuous growth."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {cert.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {cert.issuer}
                </p>

                <span className="text-sm text-gray-500 block mt-1">
                  {cert.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
;

export default Content