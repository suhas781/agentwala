"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MessageCircle, Clock } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  businessType: z.string().min(1, "Please select your business type"),
  agentInterest: z.string().min(1, "Please select an agent"),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const businessTypes = ["E-Commerce", "Service Business", "Agency", "Clinic/Healthcare", "Restaurant", "Education", "Real Estate", "Other"];
const agentOptions = ["Not sure yet", "AI FAQ Chatbot", "Instagram Auto-Responder", "Review & Reputation Agent", "Appointment Booking Bot", "Internal Ops Alert Agent", "Invoice & Document Agent", "WhatsApp Business Bot", "Blog & SEO Content Agent", "Social Media Content Agent", "Lead Follow-up Bot", "Reporting & Analytics Agent", "Knowledge Base Chatbot", "HR Onboarding Agent", "CRM Nurture Agent", "E-Commerce Operations Agent", "Cold Email Outreach Agent", "Ad Copy & Creative Agent", "Short-Form Video Agent", "Website + AI Chat", "Full-Stack Sales Agent"];

export default function ContactForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (json.success) { setSubmitted(true); reset(); }
      else setError("Something went wrong. Please try again or WhatsApp us directly.");
    } catch { setError("Network error. Please WhatsApp us directly at +91 63616 64210."); }
  };

  const inp = `w-full px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 transition-all placeholder:opacity-50`;
  const lbl = `block text-sm font-bold mb-1.5`;

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-max">
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 border"
            style={{ color: "var(--primary)", background: "var(--primary-light)", borderColor: "var(--border)" }}>
            📬 Get Started Free
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
            Let&apos;s Build Your<span className="gradient-text"> AI Agent</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            Book a free 20-minute call. We&apos;ll tell you exactly which agent fits your business — no pressure, no commitment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-3">
            {submitted ? (
              <div className="rounded-2xl p-10 text-center border border-green-500/30" style={{ background: "var(--bg)" }}>
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>We&apos;ve Got Your Details!</h3>
                <p className="mb-6 leading-relaxed" style={{ color: "var(--muted)" }}>Thanks for reaching out! We&apos;ll contact you within 2 hours on WhatsApp.</p>
                <a href="https://wa.me/916361664210?text=Hi%20AgentWala!%20I%27m%20interested%20in%20an%20AI%20agent%20for%20my%20business."
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white font-bold px-6 py-3 rounded-full hover:bg-green-600 transition-all"
                  style={{ fontFamily: "var(--font-nunito)" }}>💬 WhatsApp Us Now</a>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border p-6 md:p-8 shadow-sm"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className={lbl} style={{ color: "var(--text)" }}>Full Name *</label>
                    <input {...register("name")} placeholder="Rahul Sharma"
                      className={inp} style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }} />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className={lbl} style={{ color: "var(--text)" }}>Phone Number *</label>
                    <input {...register("phone")} placeholder="9876543210" type="tel"
                      className={inp} style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }} />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className="mb-5">
                  <label className={lbl} style={{ color: "var(--text)" }}>Email Address *</label>
                  <input {...register("email")} placeholder="rahul@example.com" type="email"
                    className={inp} style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }} />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className={lbl} style={{ color: "var(--text)" }}>Business Type *</label>
                    <select {...register("businessType")} className={inp}
                      style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }}>
                      <option value="">Select type...</option>
                      {businessTypes.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.businessType && <p className="text-xs text-red-500 mt-1">{errors.businessType.message}</p>}
                  </div>
                  <div>
                    <label className={lbl} style={{ color: "var(--text)" }}>Agent Interest *</label>
                    <select {...register("agentInterest")} className={inp}
                      style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }}>
                      <option value="">Select agent...</option>
                      {agentOptions.map((a) => <option key={a} value={a}>{a}</option>)}
                    </select>
                    {errors.agentInterest && <p className="text-xs text-red-500 mt-1">{errors.agentInterest.message}</p>}
                  </div>
                </div>
                <div className="mb-6">
                  <label className={lbl} style={{ color: "var(--text)" }}>Message (optional)</label>
                  <textarea {...register("message")} placeholder="Tell us about your business..." className={`${inp} resize-none`} rows={4}
                    style={{ background: "var(--surface)", border: `1px solid var(--border)`, color: "var(--text)" }} />
                </div>
                {error && <div className="mb-4 p-3 rounded-xl text-sm text-red-500 border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>{error}</div>}
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-base disabled:opacity-60 cursor-pointer">
                  {isSubmitting ? "Sending..." : "Book My Free Call 🚀"}
                </button>
                <p className="text-xs text-center mt-3" style={{ color: "var(--muted)" }}>We&apos;ll reply within 2 hours on WhatsApp. No spam, ever.</p>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.35 }} className="lg:col-span-2 flex flex-col gap-4">
            {[
              { icon: <Phone className="w-5 h-5" style={{ color: "var(--primary)" }} />, label: "Call / WhatsApp", value: "+91 63616 64210", href: "tel:+916361664210" },
              { icon: <Mail className="w-5 h-5" style={{ color: "var(--secondary)" }} />, label: "Email", value: "suhasgs834@gmail.com", href: "mailto:suhasgs834@gmail.com" },
              { icon: <Clock className="w-5 h-5" style={{ color: "var(--accent)" }} />, label: "Response Time", value: "We reply within 2 hours on WhatsApp", href: null },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl p-5 border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm shrink-0" style={{ background: "var(--surface)" }}>{item.icon}</div>
                  <div>
                    <div className="text-xs font-bold uppercase mb-0.5" style={{ color: "var(--muted)" }}>{item.label}</div>
                    {item.href
                      ? <a href={item.href} className="font-bold text-sm transition-colors hover:opacity-80" style={{ color: "var(--text)" }}>{item.value}</a>
                      : <span className="font-medium text-sm" style={{ color: "var(--muted)" }}>{item.value}</span>}
                  </div>
                </div>
              </div>
            ))}
            <a href="https://wa.me/916361664210?text=Hi%20AgentWala!%20I%27m%20interested%20in%20an%20AI%20agent%20for%20my%20business."
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-2xl transition-all text-base shadow-md"
              style={{ fontFamily: "var(--font-nunito)" }}>
              <MessageCircle className="w-5 h-5" />Message Us on WhatsApp →
            </a>
            <div className="text-center p-4 rounded-2xl border" style={{ background: "var(--primary-light)", borderColor: "var(--border)" }}>
              <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>🎙️ Prefer a call? We do free 20-min strategy sessions.</p>
              <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>No pitch. Just honest advice for your business.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
