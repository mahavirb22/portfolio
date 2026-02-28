import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function FadeInWhenVisible({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

const skillCategories = [
  {
    title: "Frontend",
    color: "from-accent to-cyan",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Redux",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    color: "from-emerald to-cyan",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "FastAPI",
      "REST APIs",
      "GraphQL",
    ],
  },
  {
    title: "AI / ML",
    color: "from-purple-500 to-accent",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenAI API",
      "LangChain",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    title: "Tools & DevOps",
    color: "from-orange-500 to-amber-400",
    skills: [
      "Git / GitHub",
      "Docker",
      "AWS",
      "PostgreSQL",
      "MongoDB",
      "Linux",
      "CI/CD",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 lg:py-36 bg-dark-800/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-accent font-mono text-sm tracking-wider uppercase mb-3">
              // Skills
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              My Tech Stack
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto">
              Technologies and tools I work with to bring ideas to life.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <FadeInWhenVisible key={cat.title} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 h-full hover:border-accent/30 transition-all duration-300 group">
                {/* Category header */}
                <div className="mb-5">
                  <div
                    className={`inline-block h-1 w-10 rounded-full bg-gradient-to-r ${cat.color} mb-3 group-hover:w-16 transition-all duration-300`}
                  />
                  <h3 className="text-white font-bold text-lg">{cat.title}</h3>
                </div>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium bg-white/5 text-slate-300 rounded-lg border border-white/5 hover:border-accent/30 hover:text-white hover:bg-accent/10 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
