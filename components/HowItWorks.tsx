"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    emoji: "🗣️", step: "01", title: "Tell Us Your Problem",
    desc: "Book a free 20-minute call. We'll understand your business, your pain points, and what's eating your time.",
  },
  {
    emoji: "🔧", step: "02", title: "We Build Your Agent",
    desc: "We custom-build, test, and integrate your AI agent in days — connected to WhatsApp, your website, or any tool you use.",
  },
  {
    emoji: "🚀", step: "03", title: "You Sit Back",
    desc: "Your agent goes live and starts handling tasks 24/7. We handle all maintenance, updates, and monitoring every month.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            ⚙️ Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            From Zero to Automated
            <br /><span className="gradient-text">in 3 Steps</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
            We handle the entire process so you can focus on running your business.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-20 left-1/6 right-1/6 h-0.5 z-0"
            style={{ background: "linear-gradient(90deg, var(--primary), var(--secondary), var(--green))", opacity: 0.3 }} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative rounded-2xl p-8 border card-shadow"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <div className="absolute -top-4 left-8">
                  <span className="text-xs font-black px-2 py-1 rounded-full border shadow-sm"
                    style={{ color: "var(--muted)", background: "var(--surface)", borderColor: "var(--border)" }}>
                    STEP {step.step}
                  </span>
                </div>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm"
                  style={{ background: "var(--primary-light)" }}>
                  {step.emoji}
                </div>
                <h3 className="text-xl font-black mb-3" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
                  {step.title}
                </h3>
                <p className="leading-relaxed" style={{ color: "var(--muted)" }}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border shadow items-center justify-center"
                    style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}>→</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <button onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary px-8 py-4 text-base cursor-pointer">
            Start Your Automation Journey 🚀
          </button>
        </motion.div>
      </div>
    </section>
  );
}
