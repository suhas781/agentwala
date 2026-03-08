"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const tiers = [
  { name: "Starter", emoji: "🌱", setupRange: "₹4,999 – ₹9,999", maintenanceRange: "₹999 – ₹1,999/mo", agents: ["AI FAQ Chatbot", "Instagram Auto-Responder", "Review Agent", "Booking Bot", "Ops Alert Agent", "Invoice Agent", "WhatsApp Bot", "Blog Agent"] },
  { name: "Growth", emoji: "🚀", setupRange: "₹10,999 – ₹19,999", maintenanceRange: "₹2,199 – ₹3,999/mo", agents: ["Social Media Agent", "Lead Follow-up Bot", "Reporting Agent", "Knowledge Base Bot", "HR Onboarding Agent", "CRM Nurture Agent", "Cold Email Agent", "Ad Copy Agent"] },
  { name: "Premium", emoji: "💎", setupRange: "₹22,999 – ₹34,999", maintenanceRange: "₹4,599 – ₹6,999/mo", agents: ["Short-Form Video Agent", "Website + AI Chat", "Full-Stack Sales Agent"] },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-max">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            💰 Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            Simple, Transparent<span className="gradient-text"> Pricing</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            No monthly platform fees. No hidden charges. Pay once to set up, pay a small fee to keep it running.
          </p>
        </motion.div>

        {/* How pricing works */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {[
            { icon: "🔧", title: "Setup Fee", badge: "One-time", desc: "We build, integrate, and deploy your agent. You pay this once.", highlight: "Pay once, own it forever" },
            { icon: "🛡️", title: "Monthly Maintenance", badge: "Every month", desc: "We keep it updated, monitored, and working perfectly. Bug fixes, prompt updates, WhatsApp support.", highlight: "Cancel anytime, no contracts" },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.15 }}
              className="p-6 rounded-2xl border card-shadow"
              style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
              <div className="flex items-start gap-4">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-black text-xl" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>{item.title}</h3>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">{item.badge}</span>
                  </div>
                  <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--muted)" }}>{item.desc}</p>
                  <p className="text-xs font-bold" style={{ color: "var(--primary)" }}>✅ {item.highlight}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {tiers.map((tier, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="rounded-2xl border overflow-hidden card-shadow" style={{ borderColor: "var(--border)" }}>
              <div className="px-5 py-4" style={{ background: "var(--primary-light)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{tier.emoji}</span>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full"
                    style={{ background: "var(--primary)", color: "white" }}>{tier.name}</span>
                </div>
                <div className="font-black text-2xl mb-0.5" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>{tier.setupRange}</div>
                <div className="text-sm" style={{ color: "var(--muted)" }}>Setup (one-time)</div>
                <div className="font-bold text-base mt-1" style={{ color: "var(--green)" }}>+ {tier.maintenanceRange}</div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>Monthly maintenance</div>
              </div>
              <div className="px-5 py-4" style={{ background: "var(--surface)" }}>
                <div className="text-xs font-bold uppercase mb-2" style={{ color: "var(--muted)" }}>Includes</div>
                <ul className="flex flex-col gap-1">
                  {tier.agents.map((a) => (
                    <li key={a} className="text-sm flex items-start gap-1.5" style={{ color: "var(--muted)" }}>
                      <span style={{ color: "var(--primary)" }}>•</span> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle deal */}
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl p-6 md:p-8 text-center"
          style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)" }}>
          <div className="text-3xl mb-3">🎉</div>
          <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "var(--font-nunito)" }}>
            Bundle 3+ Agents → Get 20% Off
          </h3>
          <p className="text-indigo-100 text-base mb-6 max-w-md mx-auto">
            Combine multiple agents and save on your total setup fee. The more you automate, the more you save.
          </p>
          <button onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-white font-black px-8 py-3.5 rounded-full transition-all hover:shadow-lg cursor-pointer"
            style={{ color: "var(--primary)", fontFamily: "var(--font-nunito)" }}>
            Get Bundle Pricing →
          </button>
        </motion.div>
        <p className="text-center text-xs mt-6" style={{ color: "var(--muted)" }}>
          All prices + GST as applicable · 1 USD ≈ ₹92 reference rate
        </p>
      </div>
    </section>
  );
}
