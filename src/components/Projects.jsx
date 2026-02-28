import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink } from "lucide-react";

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

const projects = [
  {
    title: "AI Chat Platform",
    description:
      "A real-time conversational AI platform powered by GPT-4 with streaming responses, conversation memory, and a beautiful chat interface.",
    tech: ["React", "Node.js", "OpenAI", "Socket.io", "MongoDB"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-accent to-cyan",
  },
  {
    title: "E-Commerce Dashboard",
    description:
      "A full-featured admin dashboard for e-commerce stores with analytics, order management, inventory tracking, and real-time notifications.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-emerald to-cyan",
  },
  {
    title: "DevCollab",
    description:
      "A collaborative code editor with real-time sync, video chat, and integrated terminal — built for remote pair programming sessions.",
    tech: ["React", "WebRTC", "Express", "Redis", "Docker"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-purple-500 to-accent",
  },
  {
    title: "Smart Finance Tracker",
    description:
      "An AI-powered personal finance app that categorizes expenses automatically, predicts spending patterns, and offers budgeting insights.",
    tech: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-orange-500 to-amber-400",
  },
  {
    title: "Portfolio Generator",
    description:
      "A CLI tool and web app that generates modern developer portfolios from a simple JSON config — deploy in seconds.",
    tech: ["React", "Tailwind", "Node.js", "Vercel API"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-pink-500 to-accent",
  },
  {
    title: "ML Image Classifier",
    description:
      "A deep learning image classification service with a drag-and-drop UI, supporting custom model training and real-time inference.",
    tech: ["PyTorch", "FastAPI", "React", "Docker", "AWS"],
    github: "https://github.com",
    live: "https://example.com",
    accent: "from-cyan to-emerald",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 lg:py-36">
      {/* Section divider */}
      <div className="glow-line w-48 mx-auto mb-20 opacity-40" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-accent font-mono text-sm tracking-wider uppercase mb-3">
              // Projects
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Featured Work
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto">
              A selection of projects I've built — each one a unique challenge
              and learning experience.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <FadeInWhenVisible key={project.title} delay={i * 0.08}>
              <div className="glass rounded-2xl overflow-hidden h-full flex flex-col hover:border-accent/30 transition-all duration-300 group hover:-translate-y-1">
                {/* Gradient top bar */}
                <div
                  className={`h-1 bg-gradient-to-r ${project.accent} opacity-60 group-hover:opacity-100 transition-opacity`}
                />

                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs font-mono bg-white/5 text-slate-300 rounded-md border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white border border-white/10 hover:border-accent/40 rounded-lg transition-all duration-200 hover:bg-white/5"
                    >
                      <Github size={15} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-accent/20 hover:bg-accent/30 border border-accent/20 rounded-lg transition-all duration-200"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}
