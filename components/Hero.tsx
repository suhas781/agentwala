"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const trustBadges = [
  { icon: "✅", label: "One-time Setup Fee" },
  { icon: "🛡️", label: "Low Monthly Maintenance" },
  { icon: "📞", label: "WhatsApp Support Included" },
  { icon: "🚀", label: "Agent Ready in Days" },
  { icon: "🇮🇳", label: "Built for India" },
];

const messages = [
  { from: "customer", text: "Hi, I want to know about your services" },
  { from: "bot", text: "Hi! 👋 I'm the AI assistant for this business. I'd love to help you!", delay: 1.2 },
  { from: "customer", text: "What are your working hours?" },
  { from: "bot", text: "We're open Mon–Sat, 9am–7pm IST. Need after-hours help? 😊", delay: 2.8 },
  { from: "customer", text: "Do you offer free consultations?" },
  { from: "bot", text: "Yes! Book a free 30-min call here 👉 agentwala.in/book", delay: 4.4 },
];

export default function Hero() {
  const [visibleMessages, setVisibleMessages] = useState<number>(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    messages.forEach((msg, i) => {
      if (i === 0) { timers.push(setTimeout(() => setVisibleMessages(1), 500)); return; }
      const baseDelay = (msg.delay || 0) * 1000;
      timers.push(setTimeout(() => setTyping(true), baseDelay));
      timers.push(setTimeout(() => { setTyping(false); setVisibleMessages(i + 1); }, baseDelay + 800));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16" style={{ background: "var(--bg)" }}>
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 dark:opacity-10"
          style={{ background: "radial-gradient(circle, #4f46e5, transparent)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 -right-32 w-80 h-80 rounded-full opacity-15 dark:opacity-10"
          style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }}
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 30, 0], scale: [1, 0.9, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-20 left-1/3 w-64 h-64 rounded-full opacity-10 dark:opacity-5"
          style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }}
        />
      </div>

      <div className="container-max w-full py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 border"
              style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              20 AI Agent Services Available Now
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6"
              style={{ fontFamily: "var(--font-nunito)", letterSpacing: "-0.02em", color: "var(--text)" }}
            >
              Your Business,<br />Running on{" "}
              <span className="gradient-text">AI Autopilot</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="text-lg mb-8 max-w-lg leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Custom AI agents for Indian businesses. One-time setup. Small monthly maintenance.{" "}
              <strong style={{ color: "var(--text)" }}>No giant monthly bills.</strong>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary px-8 py-4 text-base cursor-pointer"
              >
                Book a Free Call 🚀
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => document.querySelector("#agents")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 text-base font-bold rounded-full border-2 transition-all cursor-pointer"
                style={{ borderColor: "var(--border)", color: "var(--primary)", fontFamily: "var(--font-nunito)" }}
              >
                See All Agents →
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-2">
              {trustBadges.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.08 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border card-shadow"
                  style={{ background: "var(--surface)", color: "var(--text)", borderColor: "var(--border)" }}
                >
                  <span>{badge.icon}</span><span>{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: WhatsApp demo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-sm">
              <div className="rounded-3xl shadow-2xl overflow-hidden border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                {/* WhatsApp header */}
                <div className="px-4 py-3 flex items-center gap-3" style={{ background: "#075E54" }}>
                  <div className="w-9 h-9 rounded-full bg-green-400 flex items-center justify-center text-lg">🤖</div>
                  <div>
                    <div className="text-white font-bold text-sm">AI Business Assistant</div>
                    <div className="text-green-200 text-xs">online</div>
                  </div>
                </div>

                {/* Chat area */}
                <div className="p-4 min-h-64 flex flex-col gap-3" style={{ background: "#e5ddd5" }}>
                  {messages.slice(0, visibleMessages).map((msg, i) => (
                    <motion.div
                      key={i} initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
                      className={`flex ${msg.from === "customer" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-sm text-slate-800 ${
                        msg.from === "customer" ? "bg-green-100 rounded-tr-sm" : "bg-white rounded-tl-sm"
                      }`}>
                        {msg.text}
                        <div className="text-[10px] text-slate-400 text-right mt-0.5">{msg.from === "bot" ? "✓✓" : "✓"}</div>
                      </div>
                    </motion.div>
                  ))}
                  {typing && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                      <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                            className="w-2 h-2 bg-slate-400 rounded-full" />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Input bar */}
                <div className="border-t px-4 py-3 flex items-center gap-2" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                  <div className="flex-1 rounded-full px-4 py-2 text-sm" style={{ background: "var(--bg)", color: "var(--muted)" }}>
                    Type a message...
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs">➤</div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm font-medium" style={{ color: "var(--muted)" }}>
                  ✨ Powered by AgentWala AI — replies in seconds, 24/7
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
