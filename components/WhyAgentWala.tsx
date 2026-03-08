"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const benefits = [
  { emoji: "🇮🇳", title: "Built for India", desc: "We understand Indian business needs, Hindi/English support, WhatsApp-first workflows, and Indian pricing." },
  { emoji: "⚡", title: "Ready in Days, Not Months", desc: "No long onboarding. Most agents go live within 3–7 working days after your briefing call." },
  { emoji: "💸", title: "No Big Monthly Bills", desc: "Pay once to set up. Only pay a small maintenance fee monthly — not a giant SaaS subscription." },
  { emoji: "🛡️", title: "We Handle Everything", desc: "You don't need to be technical. We build it, manage it, and fix it. You just use it." },
  { emoji: "📞", title: "Direct WhatsApp Support", desc: "Talk directly to the team that built your agent. No ticket systems, no bots for support." },
  { emoji: "📈", title: "Real ROI, Real Savings", desc: "Our clients save 10–30 hours per week. That's real money back in your pocket every month." },
];

export default function WhyAgentWala() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="container-max">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            ✅ Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            Why Indian Businesses
            <br /><span className="gradient-text">Choose AgentWala</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
            We&apos;re not just another tech company. We understand how Indian businesses really work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 border card-shadow"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                style={{ background: "var(--primary-light)" }}>
                {item.emoji}
              </div>
              <h3 className="text-lg font-black mb-2" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
