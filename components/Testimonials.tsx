"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", business: "Online Clothing Store", city: "Bengaluru", emoji: "👗", quote: "The WhatsApp bot handles 90% of my customer queries now. I used to spend 3 hours a day on messages — now it's 20 minutes. Best investment for my store!", agent: "WhatsApp Business Bot" },
  { name: "Rahul Mehta", business: "Digital Marketing Agency", city: "Mumbai", emoji: "📊", quote: "The lead follow-up bot books 4–5 calls every week without me doing anything. Best investment I've made for my agency. ROI was visible in the first month.", agent: "Lead Follow-up Bot" },
  { name: "Anita Reddy", business: "Physiotherapy Clinic", city: "Hyderabad", emoji: "🏥", quote: "Appointment bookings used to be chaos on WhatsApp. Now it's fully automated and no-shows have dropped massively. My staff is so much less stressed.", agent: "Appointment Booking Bot" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "var(--surface)" }}>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)",
        backgroundSize: "32px 32px",
      }} />
      <div className="container-max relative">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            💬 Client Stories
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            What Our<span className="gradient-text"> Clients Say</span>
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{ color: "var(--muted)" }}>Real results from real Indian business owners.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-2xl p-6 border card-shadow flex flex-col"
              style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="leading-relaxed text-sm flex-1 mb-6" style={{ color: "var(--muted)" }}>&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0" style={{ background: "var(--primary-light)" }}>{t.emoji}</div>
                <div>
                  <div className="font-bold text-sm" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>{t.name}</div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>{t.business} · {t.city}</div>
                  <div className="text-xs font-semibold mt-0.5" style={{ color: "var(--secondary)" }}>Using: {t.agent}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
