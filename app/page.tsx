"use client";

import Image from "next/image";
import { useState } from "react";

const features = [
  {
    icon: "⚡",
    title: "Instant Deployment",
    description:
      "Launch a fully-trained AI bot in minutes. No machine learning expertise required — just describe what you need and AmpBot handles the rest.",
    stat: "< 5 min setup",
  },
  {
    icon: "🤖",
    title: "Custom AI Agents",
    description:
      "Purpose-built bots for sales, support, HR, and operations. Each agent learns your business context and speaks in your brand voice.",
    stat: "10+ use cases",
  },
  {
    icon: "🔗",
    title: "Seamless Integrations",
    description:
      "Connect to Slack, Discord, WhatsApp, email, CRMs, and your internal tools. AmpBot bots live where your team already works.",
    stat: "50+ integrations",
  },
  {
    icon: "📈",
    title: "Real-Time Analytics",
    description:
      "Track every conversation, measure impact, and continuously improve. A live dashboard shows ROI from day one.",
    stat: "Live insights",
  },
];

const steps = [
  {
    num: "01",
    title: "Define Your Bot",
    description:
      "Tell us what your bot should do — answer support tickets, qualify leads, onboard employees, or automate internal workflows.",
  },
  {
    num: "02",
    title: "Train on Your Data",
    description:
      "Upload your docs, connect your knowledge base, and AmpBot fine-tunes an AI agent that knows your business inside and out.",
  },
  {
    num: "03",
    title: "Deploy Everywhere",
    description:
      "Ship your bot to Slack, WhatsApp, your website, or internal portals. One bot, deployed wherever your users are.",
  },
  {
    num: "04",
    title: "Amplify & Scale",
    description:
      "Watch productivity soar. Your bot handles thousands of requests simultaneously, freeing your team for high-value work.",
  },
];

const useCases = [
  { label: "Customer Support", emoji: "🎧" },
  { label: "Sales Qualification", emoji: "💼" },
  { label: "HR & Onboarding", emoji: "👋" },
  { label: "Internal Knowledge", emoji: "🧠" },
  { label: "Lead Generation", emoji: "🎯" },
  { label: "Operations", emoji: "⚙️" },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ─── NAV ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-[#F5A623]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Image src="/logo-icon.svg" alt="AmpBot" width={36} height={36} />
              <span className="text-xl font-bold text-gold-gradient">AmpBot</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-400 hover:text-[#F5A623] transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-gray-400 hover:text-[#F5A623] transition-colors">How It Works</a>
              <a href="#waitlist" className="text-sm text-gray-400 hover:text-[#F5A623] transition-colors">Early Access</a>
            </div>
            <a
              href="#waitlist"
              className="btn-shimmer text-black font-bold text-sm px-5 py-2.5 rounded-full transition-transform hover:scale-105"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center grid-bg pt-16">
        {/* Background glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#F5A623]/5 blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-[#D4AC0D]/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#F5A623]/8 blur-3xl" />
          {/* Particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                width: `${4 + i * 2}px`,
                height: `${4 + i * 2}px`,
                top: `${10 + i * 10}%`,
                left: `${5 + i * 12}%`,
                animationDelay: `${i * 1.2}s`,
                animationDuration: `${6 + i}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 border border-[#F5A623]/30 text-[#F5A623] text-sm font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span>⚡</span>
            <span>A Volt Studios Product</span>
            <span className="w-2 h-2 bg-[#F5A623] rounded-full animate-pulse" />
          </div>

          {/* Main hero logo */}
          <div className="flex justify-center mb-8">
            <div className="relative animate-float">
              <div className="absolute inset-0 rounded-full bg-[#F5A623]/20 blur-2xl scale-150" />
              <Image
                src="/logo-icon.svg"
                alt="AmpBot"
                width={120}
                height={120}
                className="relative z-10 drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            <span className="text-white">Amplify Your Team</span>
            <br />
            <span className="text-gold-gradient glow-gold-text">with AI</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Deploy intelligent AI bots that supercharge your team — handle support, close deals, onboard talent, and automate workflows at scale.
          </p>

          {/* Use case pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {useCases.map((uc) => (
              <span
                key={uc.label}
                className="bg-white/5 border border-white/10 text-gray-300 text-sm px-3 py-1.5 rounded-full hover:border-[#F5A623]/50 hover:text-[#F5A623] transition-all cursor-default"
              >
                {uc.emoji} {uc.label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#waitlist"
              className="btn-shimmer text-black font-black text-lg px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-lg shadow-[#F5A623]/30"
            >
              Get Early Access →
            </a>
            <a
              href="#how-it-works"
              className="border border-[#F5A623]/40 text-[#F5A623] font-bold text-lg px-8 py-4 rounded-full hover:bg-[#F5A623]/10 transition-all"
            >
              See How It Works
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto border-t border-white/5 pt-10">
            {[
              { value: "10x", label: "Team Productivity" },
              { value: "24/7", label: "Always On" },
              { value: "∞", label: "Scale Without Limits" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-black text-gold-gradient">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#F5A623]/50 to-transparent" />
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1200]/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[#F5A623] text-sm font-bold uppercase tracking-widest mb-4">
              <span className="w-8 h-px bg-[#F5A623]" />
              Why AmpBot
              <span className="w-8 h-px bg-[#F5A623]" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Built to <span className="text-gold-gradient">Supercharge</span> Teams
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to deploy, manage, and scale AI bots — without an AI team.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group relative gradient-border rounded-2xl p-6 hover:bg-[#1a1200]/50 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F5A623]/0 to-[#D4AC0D]/0 group-hover:from-[#F5A623]/5 group-hover:to-[#D4AC0D]/5 transition-all duration-300" />
                
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <div className="inline-block bg-[#F5A623]/10 text-[#F5A623] text-xs font-bold px-2 py-1 rounded mb-3">
                    {f.stat}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 rounded-tr-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#F5A623]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>

          {/* Integration logos placeholder */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 text-sm uppercase tracking-widest mb-6">Integrates with your stack</p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Slack", "WhatsApp", "Discord", "Notion", "HubSpot", "Salesforce", "Zendesk", "Intercom"].map((tool) => (
                <div
                  key={tool}
                  className="bg-white/5 border border-white/10 text-gray-400 text-sm px-4 py-2 rounded-lg hover:border-[#F5A623]/30 hover:text-gray-200 transition-all"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 relative grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-[#F5A623] text-sm font-bold uppercase tracking-widest mb-4">
              <span className="w-8 h-px bg-[#F5A623]" />
              Process
              <span className="w-8 h-px bg-[#F5A623]" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              From Zero to Bot in <span className="text-gold-gradient">Minutes</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Four simple steps. No ML engineers. No months of setup.
            </p>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <div key={step.num} className="relative text-center group">
                  {/* Step number circle */}
                  <div className="relative mx-auto mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F5A623] to-[#D4AC0D] flex items-center justify-center mx-auto glow-gold group-hover:scale-110 transition-transform duration-300">
                      <span className="text-black font-black text-xl">{step.num}</span>
                    </div>
                    {/* Arrow between steps */}
                    {i < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 text-[#F5A623]/40 text-2xl">→</div>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#F5A623] transition-colors">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Code/terminal window mock */}
          <div className="mt-16 rounded-2xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl shadow-[#F5A623]/5">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-[#0a0a0a]">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-gray-600 text-xs">ampbot-deploy.sh</span>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="text-gray-600">$ <span className="text-[#F5A623]">ampbot</span> init --name=&quot;SupportBot&quot; --type=customer-support</div>
              <div className="text-green-400 mt-2">✓ Bot initialized</div>
              <div className="text-gray-600 mt-1">$ <span className="text-[#F5A623]">ampbot</span> train --docs=./knowledge-base/</div>
              <div className="text-green-400 mt-2">✓ Training complete — 847 docs indexed</div>
              <div className="text-gray-600 mt-1">$ <span className="text-[#F5A623]">ampbot</span> deploy --channel=slack,whatsapp</div>
              <div className="text-green-400 mt-2">✓ SupportBot is live on 2 channels</div>
              <div className="text-[#F5A623] mt-3 animate-pulse">▋</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF / QUOTE ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5A623]/5 via-[#D4AC0D]/10 to-[#F5A623]/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="text-5xl mb-6">💬</div>
          <blockquote className="text-2xl sm:text-3xl font-bold text-white leading-relaxed mb-6">
            &ldquo;We replaced 3 full-time support agents with one AmpBot. Response times dropped from 4 hours to{" "}
            <span className="text-gold-gradient">30 seconds</span>.&rdquo;
          </blockquote>
          <cite className="text-gray-400 not-italic">
            <span className="text-white font-semibold">Early Access Customer</span> · Operations Lead, SaaS Company
          </cite>
        </div>
      </section>

      {/* ─── WAITLIST / CTA ─── */}
      <section id="waitlist" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1200]/30 to-transparent pointer-events-none" />
        {/* Big glow blob */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[400px] rounded-full bg-[#F5A623]/8 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 border border-[#F5A623]/30 text-[#F5A623] text-sm font-bold px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-[#F5A623] rounded-full animate-pulse" />
            Limited Early Access — Now Open
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Ready to <span className="text-gold-gradient">Amplify</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join the waitlist for early access. We&apos;re onboarding teams in batches — get in early for priority access and founding customer pricing.
          </p>

          {submitted ? (
            <div className="bg-[#F5A623]/10 border border-[#F5A623]/40 rounded-2xl p-8">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-[#F5A623] mb-2">You&apos;re on the list!</h3>
              <p className="text-gray-400">
                We&apos;ll reach out as soon as your spot opens up. Expect big things.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@company.com"
                required
                className="flex-1 bg-white/5 border border-white/10 text-white placeholder-gray-600 px-5 py-4 rounded-full focus:outline-none focus:border-[#F5A623]/60 focus:bg-white/8 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-shimmer text-black font-black px-8 py-4 rounded-full hover:scale-105 transition-transform disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {loading ? "Adding..." : "Get Early Access →"}
              </button>
            </form>
          )}

          <p className="text-gray-600 text-sm mt-4">
            No spam. No CC required. Just early access to the future of team AI.
          </p>

          {/* Perk bullets */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: "🏷️", title: "Founding Pricing", desc: "Locked in forever" },
              { icon: "🚀", title: "Priority Onboarding", desc: "Skip the line" },
              { icon: "🎯", title: "Custom Bot Build", desc: "We build it with you" },
            ].map((perk) => (
              <div key={perk.title} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="text-2xl mb-2">{perk.icon}</div>
                <div className="font-bold text-white text-sm">{perk.title}</div>
                <div className="text-gray-500 text-xs mt-1">{perk.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo + brand */}
            <div className="flex items-center gap-3">
              <Image src="/logo-full.svg" alt="AmpBot" width={160} height={40} />
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <a href="#features" className="hover:text-[#F5A623] transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-[#F5A623] transition-colors">How It Works</a>
              <a href="#waitlist" className="hover:text-[#F5A623] transition-colors">Early Access</a>
              <a href="mailto:hello@ampbot.io" className="hover:text-[#F5A623] transition-colors">Contact</a>
            </div>

            {/* Volt Studios credit */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Built with</span>
              <span className="text-[#F5A623]">⚡</span>
              <span>by</span>
              <a
                href="https://voltstudios.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A623] font-bold hover:text-[#D4AC0D] transition-colors"
              >
                Volt Studios
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-700">
            <span>© 2026 AmpBot · ampbot.io · All rights reserved</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gray-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-500 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
