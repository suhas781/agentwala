# AgentWala 🤖

**AI Agents for Indian Businesses** · Setup once. Run forever.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Email:** Resend API
- **Deployment:** Vercel

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.local` and fill in your Resend API key:
```env
RESEND_API_KEY=re_your_key_here
NEXT_PUBLIC_SITE_URL=https://agentwala.vercel.app
```
Get a Resend API key at [resend.com](https://resend.com)

### 3. Run the dev server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Add env vars: `RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL`
4. Deploy ✅

## Site Sections
1. Navbar — sticky with hamburger mobile menu
2. Hero — animated WhatsApp demo + trust badges
3. How It Works — 3-step process
4. 20 AI Agents Menu — filterable with pricing
5. Pricing — tiers + 20% bundle deal
6. Why AgentWala — 6 differentiators
7. Testimonials — 3 client stories
8. FAQ — accordion with 8 Q&As
9. Contact Form — with Zod validation + email via Resend
10. Footer — 4-column with links

## Contact Form Email Setup
The `/api/contact` route:
- Sends owner notification email to `agentwala1@gmail.com`
- Sends auto-reply confirmation to the lead
- Works without Resend key (console-logs in dev mode)

## Contact
- **Phone:** +91 63616 64210
- **Email:** agentwala1@gmail.com
- **WhatsApp:** [wa.me/916361664210](https://wa.me/916361664210)
