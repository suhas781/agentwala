"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type Category = "All" | "Support" | "Sales" | "Marketing" | "Content" | "Operations";

const agents = [
  { id: 1, emoji: "🤖", name: "AI FAQ Chatbot", category: "Support", setup: "₹4,999", maintenance: "₹999", tags: ["Popular"], desc: "Instantly answers your most common customer questions 24/7, reducing your support load significantly.", why: "Saves 2–3 hours daily on repetitive questions. Customers get instant answers at any time, improving satisfaction." },
  { id: 2, emoji: "📸", name: "Instagram Auto-Responder", category: "Marketing", setup: "₹5,999", maintenance: "₹1,199", tags: ["Hot"], desc: "Automatically replies to Instagram DMs and comments, turning followers into customers around the clock.", why: "Instagram is where Gen Z shops. This bot ensures no DM goes unanswered, even at 2am." },
  { id: 3, emoji: "⭐", name: "Review & Reputation Agent", category: "Marketing", setup: "₹6,499", maintenance: "₹1,299", tags: [], desc: "Monitors and responds to Google, Zomato, and other review platforms automatically to protect your brand.", why: "89% of customers read reviews. Prompt replies show professionalism and boost your local SEO ranking." },
  { id: 4, emoji: "📅", name: "Appointment Booking Bot", category: "Sales", setup: "₹7,499", maintenance: "₹1,499", tags: ["Popular"], desc: "Lets customers book, reschedule, or cancel appointments via WhatsApp or your website, 24/7.", why: "Eliminate phone tag and double-bookings. Clinics and salons save 5+ hours per week on scheduling." },
  { id: 5, emoji: "🔔", name: "Internal Ops Alert Agent", category: "Operations", setup: "₹7,999", maintenance: "₹1,599", tags: [], desc: "Sends smart alerts to your team on WhatsApp or Slack when key business events happen.", why: "Never miss a low-stock alert, delayed shipment, or overdue payment again. Stay in control." },
  { id: 6, emoji: "📑", name: "Invoice & Document Agent", category: "Operations", setup: "₹8,499", maintenance: "₹1,699", tags: ["New"], desc: "Automatically generates and sends invoices, receipts, and documents via WhatsApp or email.", why: "Eliminates manual document creation. Looks professional and saves 1–2 hours per day." },
  { id: 7, emoji: "💬", name: "WhatsApp Business Bot", category: "Support", setup: "₹8,999", maintenance: "₹1,799", tags: ["Hot"], desc: "A full-featured WhatsApp bot that handles queries, collects info, and routes customers intelligently.", why: "WhatsApp is where 90% of Indian customers prefer to communicate. This is your always-on support rep." },
  { id: 8, emoji: "✍️", name: "Blog & SEO Content Agent", category: "Content", setup: "₹9,999", maintenance: "₹1,999", tags: ["New"], desc: "Generates SEO-optimized blog posts for your business automatically, driving organic traffic.", why: "Consistent content = Google rankings = free customers. One blog per week, fully automated." },
  { id: 9, emoji: "📱", name: "Social Media Content Agent", category: "Content", setup: "₹10,999", maintenance: "₹2,199", tags: [], desc: "Creates and schedules posts for Instagram, Facebook, and LinkedIn on autopilot.", why: "Posting 3x/week grows your audience 10x faster. This agent does it without you lifting a finger." },
  { id: 10, emoji: "🎯", name: "Lead Follow-up Bot", category: "Sales", setup: "₹11,999", maintenance: "₹2,399", tags: ["Hot"], desc: "Automatically follows up with every lead via WhatsApp with personalized, timed messages.", why: "80% of sales require 5+ follow-ups. This bot never forgets, never gets tired, never misses a lead." },
  { id: 11, emoji: "📊", name: "Reporting & Analytics Agent", category: "Operations", setup: "₹12,999", maintenance: "₹2,599", tags: [], desc: "Delivers daily/weekly business reports to your WhatsApp — sales, orders, leads, and more.", why: "Make data-driven decisions without opening 5 dashboards. Your business KPIs, every morning." },
  { id: 12, emoji: "🧠", name: "Knowledge Base Chatbot", category: "Support", setup: "₹13,999", maintenance: "₹2,799", tags: ["New"], desc: "A smart chatbot trained on your business documents, SOPs, and FAQs for deep Q&A support.", why: "Perfect for complex products or services. Answers detailed questions from your own knowledge base." },
  { id: 13, emoji: "🧾", name: "HR Onboarding Agent", category: "Operations", setup: "₹14,999", maintenance: "₹2,999", tags: [], desc: "Streamlines new employee onboarding via WhatsApp — forms, documents, tasks, all automated.", why: "Great onboarding = better retention. Save your HR team 10+ hours per new hire." },
  { id: 14, emoji: "🔁", name: "CRM Nurture Agent", category: "Sales", setup: "₹15,999", maintenance: "₹3,199", tags: [], desc: "Keeps your existing customers warm with automated check-ins, offers, and upsell messages.", why: "Existing customers are 5x easier to sell to. This agent nurtures them so they keep coming back." },
  { id: 15, emoji: "🛒", name: "E-Commerce Operations Agent", category: "Operations", setup: "₹17,999", maintenance: "₹3,599", tags: ["Popular"], desc: "Handles order confirmations, shipping updates, return requests, and inventory alerts automatically.", why: "E-commerce owners save 4–6 hours daily. Customers get real-time order updates via WhatsApp." },
  { id: 16, emoji: "📧", name: "Cold Email Outreach Agent", category: "Marketing", setup: "₹18,999", maintenance: "₹3,799", tags: [], desc: "Runs automated, personalized cold email campaigns targeting your ideal customer profile.", why: "Cold email still has a 30%+ open rate when done right. This agent does it at scale, on autopilot." },
  { id: 17, emoji: "🎯", name: "Ad Copy & Creative Agent", category: "Marketing", setup: "₹19,999", maintenance: "₹3,999", tags: ["New"], desc: "Generates high-converting ad copy, headlines, and creative briefs for your Meta and Google ads.", why: "Great copy outperforms great design. Constant fresh copy = more clicks = lower ad cost." },
  { id: 18, emoji: "🎬", name: "Short-Form Video Agent", category: "Content", setup: "₹22,999", maintenance: "₹4,599", tags: ["Hot"], desc: "Creates scripts, captions, and hooks for Reels, Shorts, and TikToks — consistently, at scale.", why: "Reels get 10x more reach than static posts. This agent keeps your content calendar full." },
  { id: 19, emoji: "🌐", name: "Website + AI Chat", category: "Support", setup: "₹24,999", maintenance: "₹4,999", tags: ["Popular"], desc: "A complete business website with a built-in AI chatbot that converts visitors into leads 24/7.", why: "Your website works while you sleep. AI chat captures leads even when you're unavailable." },
  { id: 20, emoji: "🚀", name: "Full-Stack Sales Agent", category: "Sales", setup: "₹34,999", maintenance: "₹6,999", tags: ["Hot"], desc: "The complete sales machine — lead capture, outreach, follow-up, booking, and CRM — all automated.", why: "The equivalent of a full-time sales rep, running 24/7 at a fraction of the cost." },
];

const categories: Category[] = ["All", "Support", "Sales", "Marketing", "Content", "Operations"];
const tagColors: Record<string, string> = {
  Hot: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  New: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  Popular: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

function AgentCard({ agent, index }: { agent: typeof agents[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      className="rounded-2xl border overflow-hidden card-shadow flex flex-col"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: "var(--primary-light)" }}>
              {agent.emoji}
            </div>
            <div>
              <h3 className="font-black leading-tight text-sm md:text-base"
                style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
                {agent.name}
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{ color: "var(--primary)", background: "var(--primary-light)" }}>
                {agent.category}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1 shrink-0">
            {agent.tags.map((tag) => (
              <span key={tag} className={`text-[10px] font-black px-2 py-0.5 rounded-full ${tagColors[tag]}`}>{tag}</span>
            ))}
          </div>
        </div>

        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>{agent.desc}</p>

        <div className="flex items-center gap-4 mb-4">
          <div>
            <div className="text-xs font-medium" style={{ color: "var(--muted)" }}>Setup (once)</div>
            <div className="text-lg font-black" style={{ color: "var(--text)" }}>{agent.setup}</div>
          </div>
          <div className="w-px h-8" style={{ background: "var(--border)" }} />
          <div>
            <div className="text-xs font-medium" style={{ color: "var(--muted)" }}>Maintenance/mo</div>
            <div className="text-lg font-black" style={{ color: "var(--green)" }}>{agent.maintenance}</div>
          </div>
        </div>

        <button onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer w-full"
          style={{ color: "var(--primary)" }}>
          <span>💡 Why it&apos;s worth it</span>
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
              <div className="mt-3 p-3 rounded-xl text-sm leading-relaxed"
                style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
                {agent.why}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-5 pb-5">
        <button onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          className="w-full btn-primary py-2.5 text-sm cursor-pointer">
          Get This Agent →
        </button>
      </div>
    </motion.div>
  );
}

export default function AgentsMenu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const filtered = agents.filter((a) => activeCategory === "All" || a.category === activeCategory);

  return (
    <section id="agents" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="container-max">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            🤖 20 Specialized Agents
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            20 AI Agents. Pick What
            <br /><span className="gradient-text">Your Business Needs.</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
            All agents sorted cheapest first. Filter by category to find the perfect fit.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all cursor-pointer border"
              style={activeCategory === cat
                ? { background: "var(--primary)", color: "white", borderColor: "var(--primary)" }
                : { background: "var(--surface)", color: "var(--muted)", borderColor: "var(--border)" }}
            >{cat}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((agent, i) => (<AgentCard key={agent.id} agent={agent} index={i} />))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>Not sure which agent is right for you?</p>
          <button onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary px-8 py-4 text-base cursor-pointer">
            Book Free Consultation 🎯
          </button>
        </div>
      </div>
    </section>
  );
}
