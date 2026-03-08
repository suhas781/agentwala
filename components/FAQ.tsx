"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What exactly is an AI agent?", a: "An AI agent is a software bot that can have conversations, make decisions, and take actions automatically — like replying to WhatsApp messages, booking appointments, or sending follow-ups — without you doing anything manually." },
  { q: "How long does setup take?", a: "Most agents are ready within 3–7 working days after we collect your business details. Complex agents like the Full-Stack Sales Agent may take up to 14 days." },
  { q: "Do I need any technical knowledge?", a: "Absolutely not. We handle 100% of the technical work. You just tell us what your business does and what problems you want solved." },
  { q: "What does the maintenance fee cover?", a: "Monthly maintenance covers bug fixes, performance monitoring, prompt updates, integration health checks, and WhatsApp support for any issues." },
  { q: "Can I cancel the maintenance?", a: "Yes, you can cancel monthly maintenance at any time. Your agent will continue to run but won't receive updates or support." },
  { q: "Do you support Hindi?", a: "Yes! All our agents can communicate in Hindi, English, or Hinglish depending on your customers." },
  { q: "What platforms do the agents work on?", a: "WhatsApp, Instagram, your website, email, Google Sheets, Notion, Shopify, and more depending on the agent." },
  { q: "Is there a free trial?", a: "We offer a free 20-minute strategy call where we'll show you exactly which agents would help your business most — with no obligation." },
];

function FAQItem({ faq, index, isOpen, onClick }: { faq: typeof faqs[0]; index: number; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-2xl border overflow-hidden card-shadow"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
      <button onClick={onClick} className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer">
        <span className="font-bold text-sm md:text-base" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>{faq.q}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}
          className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "var(--primary-light)" }}>
          <ChevronDown className="w-4 h-4" style={{ color: "var(--primary)" }} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="px-6 pb-5 text-sm leading-relaxed border-t pt-4" style={{ color: "var(--muted)", borderColor: "var(--border)" }}>{faq.a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="container-max">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            ❓ Got Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            Frequently Asked<span className="gradient-text"> Questions</span>
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: "var(--muted)" }}>Everything you need to know before getting started.</p>
        </motion.div>
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} isOpen={openIdx === i} onClick={() => setOpenIdx(openIdx === i ? null : i)} />
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="text-center mt-12">
          <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>Still have questions?</p>
          <a href="https://wa.me/916361664210?text=Hi%20AgentWala!%20I%27m%20interested%20in%20an%20AI%20agent%20for%20my%20business."
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm bg-green-500 text-white hover:bg-green-600 transition-all cursor-pointer"
            style={{ fontFamily: "var(--font-nunito)" }}>
            💬 Ask us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
