import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Brain, Rocket } from "lucide-react";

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

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    desc: "Writing maintainable, well-structured code that scales.",
  },
  {
    icon: Brain,
    title: "Problem Solver",
    desc: "Breaking down complex challenges into elegant solutions.",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    desc: "Quickly adapting to new technologies and frameworks.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-36">
      {/* Section divider */}
      <div className="glow-line w-48 mx-auto mb-20 opacity-40" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-accent font-mono text-sm tracking-wider uppercase mb-3">
              // About Me
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Get to know me
            </h2>
          </div>
        </FadeInWhenVisible>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-3">
            <FadeInWhenVisible delay={0.1}>
              <div className="space-y-5 text-slate-400 leading-relaxed text-lg">
                <p>
                  I'm a{" "}
                  <span className="text-white font-medium">
                    Full Stack Developer
                  </span>{" "}
                  and{" "}
                  <span className="text-white font-medium">AI Engineer</span>{" "}
                  passionate about creating digital experiences that are both
                  beautiful and functional. I enjoy working across the entire
                  stack — from crafting pixel-perfect interfaces to building
                  robust backend systems.
                </p>
                <p>
                  With a strong foundation in modern web technologies and a
                  growing expertise in machine learning, I bring a unique blend
                  of creativity and technical depth to every project. I thrive
                  in collaborative environments and love turning complex ideas
                  into production-ready applications.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new tech,
                  contributing to open source, or leveling up my skills through
                  hackathons and side projects.
                </p>
              </div>
            </FadeInWhenVisible>
          </div>

          {/* Highlight cards */}
          <div className="lg:col-span-2 space-y-4">
            {highlights.map((item, i) => (
              <FadeInWhenVisible key={item.title} delay={0.15 + i * 0.1}>
                <div className="glass rounded-2xl p-5 hover:border-accent/30 transition-all duration-300 group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent/20 transition-colors">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
