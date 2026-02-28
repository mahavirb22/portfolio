import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Send,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";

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

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com",
    label: "GitHub",
    handle: "@mahavir-dev",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com",
    label: "LinkedIn",
    handle: "Mahavir Bhandari",
  },
  {
    icon: Mail,
    href: "mailto:mahavir@example.com",
    label: "Email",
    handle: "mahavir@example.com",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, send data to an API
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-dark-800/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <p className="text-accent font-mono text-sm tracking-wider uppercase mb-3">
              // Contact
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Let's Work Together
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto">
              Have a project in mind or just want to chat? I'd love to hear from
              you.
            </p>
          </div>
        </FadeInWhenVisible>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact form */}
          <div className="lg:col-span-3">
            <FadeInWhenVisible delay={0.1}>
              <div>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm text-slate-400 mb-2 font-medium"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm text-slate-400 mb-2 font-medium"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm text-slate-400 mb-2 font-medium"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 disabled:opacity-50"
                    disabled={submitted}
                  >
                    {submitted ? (
                      <>
                        <CheckCircle size={18} />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </FadeInWhenVisible>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2">
            <FadeInWhenVisible delay={0.25}>
              <div className="space-y-6">
                {/* Location */}
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-1">
                    <MapPin size={18} className="text-accent" />
                    <span className="text-white font-medium">Location</span>
                  </div>
                  <p className="text-slate-400 text-sm ml-[30px]">
                    India — Available Worldwide
                  </p>
                </div>

                {/* Social links */}
                <div className="space-y-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-accent/30 transition-all duration-200 group block"
                    >
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                        <link.icon size={18} />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">
                          {link.label}
                        </p>
                        <p className="text-slate-400 text-xs">{link.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </div>
    </section>
  );
}
