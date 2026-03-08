"use client";
import { Bot, Phone, Mail, MessageCircle } from "lucide-react";

const agentLinks = ["AI FAQ Chatbot", "WhatsApp Business Bot", "Lead Follow-up Bot", "Appointment Booking Bot", "Instagram Auto-Responder", "Full-Stack Sales Agent"];
const companyLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "All Agents", href: "#agents" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="pt-16 pb-8" style={{ background: "#0a0f1e", color: "#94a3b8" }}>
      <div className="h-1 mb-16 -mt-16 opacity-60" style={{ background: "linear-gradient(90deg, #4f46e5, #06b6d4)" }} />
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12" style={{ borderBottom: "1px solid #1e293b" }}>
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center"><Bot className="w-5 h-5 text-white" /></div>
              <span className="font-black text-xl text-white" style={{ fontFamily: "var(--font-nunito)" }}>
                Agent<span style={{ color: "#22d3ee" }}>Wala</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748b" }}>
              AI Agents for Indian Businesses<br /><span style={{ color: "#475569", fontSize: "12px" }}>Setup once. Run forever.</span>
            </p>
            <a href="https://wa.me/916361664210?text=Hi%20AgentWala!%20I%27m%20interested%20in%20an%20AI%20agent%20for%20my%20business."
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-green-700 hover:bg-green-600 text-white px-3 py-1.5 rounded-full transition-all">
              <MessageCircle className="w-3.5 h-3.5" />Chat on WhatsApp
            </a>
          </div>
          {/* Agents */}
          <div>
            <h4 className="font-black text-white text-sm mb-4 uppercase tracking-wide" style={{ fontFamily: "var(--font-nunito)" }}>Top Agents</h4>
            <ul className="flex flex-col gap-2.5">
              {agentLinks.map((a) => (
                <li key={a}><button onClick={() => document.querySelector("#agents")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm hover:text-indigo-400 transition-colors cursor-pointer text-left" style={{ color: "#64748b" }}>{a}</button></li>
              ))}
            </ul>
          </div>
          {/* Company */}
          <div>
            <h4 className="font-black text-white text-sm mb-4 uppercase tracking-wide" style={{ fontFamily: "var(--font-nunito)" }}>Company</h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}><button onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm hover:text-indigo-400 transition-colors cursor-pointer" style={{ color: "#64748b" }}>{link.label}</button></li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="font-black text-white text-sm mb-4 uppercase tracking-wide" style={{ fontFamily: "var(--font-nunito)" }}>Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+916361664210" className="flex items-start gap-2 text-sm hover:text-white transition-colors" style={{ color: "#64748b" }}>
                <Phone className="w-4 h-4 mt-0.5 text-indigo-400 shrink-0" />+91 63616 64210
              </a>
              <a href="mailto:suhasgs834@gmail.com" className="flex items-start gap-2 text-sm hover:text-white transition-colors" style={{ color: "#64748b" }}>
                <Mail className="w-4 h-4 mt-0.5 text-indigo-400 shrink-0" />suhasgs834@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "#475569" }}>© 2026 AgentWala · AI Agents for Indian Businesses · All prices + GST</p>
          <p className="text-xs" style={{ color: "#374151" }}>Made with ❤️ for Indian businesses</p>
        </div>
      </div>
    </footer>
  );
}
