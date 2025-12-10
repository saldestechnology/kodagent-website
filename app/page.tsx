"use client";

import { useState } from "react";
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineChip,
  HiOutlineCode,
  HiOutlineDatabase,
  HiOutlineDocumentText,
  HiOutlineExclamation,
  HiOutlineMail,
  HiOutlineMenu,
  HiOutlineSearch,
  HiOutlineShieldCheck,
  HiOutlineTemplate,
  HiOutlineTerminal,
  HiOutlineX,
} from "react-icons/hi";

// --- Components ---

function RedPen({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-hand text-[#D02121] text-xl -rotate-2 inline-block ${className}`}
    >
      {children}
    </span>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 font-swiss tracking-tight">
      <span className="text-xs font-bold border border-black px-1.5 py-0.5">
        {number}
      </span>
      <span className="text-xs uppercase tracking-widest text-gray-500">
        {title}
      </span>
    </div>
  );
}

function AgentCard({
  icon: Icon,
  title,
  description,
  badge,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <div className="group border-b sm:border-r border-gray-200 p-6 sm:p-8 hover:bg-white transition-colors duration-300 relative h-full">
      <div
        className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
        aria-hidden="true"
      >
        <RedPen>Ready</RedPen>
      </div>
      <div className="mb-4 sm:mb-6 text-gray-800">
        <Icon className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" />
      </div>
      <h3 className="font-swiss font-bold text-base sm:text-lg mb-2">
        {title}
      </h3>
      <p className="font-serif text-gray-600 text-sm leading-relaxed mb-4">
        {description}
      </p>
      {badge && (
        <span className="inline-block bg-gray-100 text-[10px] font-swiss uppercase tracking-wider px-2 py-1 text-gray-500">
          {badge}
        </span>
      )}
    </div>
  );
}

function PricingCard({
  tier,
  price,
  description,
  features,
  highlight = false,
}: {
  tier: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-6 sm:p-8 border-b sm:border-r border-gray-200 relative ${highlight ? "bg-white" : ""}`}
    >
      {highlight && (
        <div className="absolute top-4 right-4">
          <RedPen>Recommended</RedPen>
        </div>
      )}
      <h3 className="font-swiss text-sm uppercase tracking-widest text-gray-500 mb-2">
        {tier}
      </h3>
      <div className="flex items-baseline mb-4 sm:mb-6">
        <span className="font-swiss font-bold text-3xl sm:text-4xl">
          {price}
        </span>
        <span className="font-serif text-gray-500 ml-2 text-sm">/ month</span>
      </div>
      <p className="font-serif text-gray-600 text-sm mb-6 sm:mb-8 min-h-[3rem]">
        {description}
      </p>

      <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
        {features.map((feat) => (
          <li
            key={feat}
            className="flex items-start gap-3 text-sm font-swiss text-gray-700"
          >
            <HiOutlineCheckCircle
              className="w-4 h-4 mt-0.5 text-gray-400 shrink-0"
              aria-hidden="true"
            />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`w-full py-3 px-6 text-xs font-bold uppercase tracking-widest border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2
        ${
          highlight
            ? "bg-[#111] text-white border-[#111] hover:bg-[#D02121] hover:border-[#D02121]"
            : "bg-transparent text-[#111] border-gray-300 hover:border-[#111]"
        }`}
      >
        Select Plan
      </button>
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#F7F7F5] min-h-screen text-[#111111] selection:bg-[#D02121] selection:text-white">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#111] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:outline-none focus:ring-2 focus:ring-[#D02121]"
      >
        Hoppa till huvudinnehall
      </a>

      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-[#F7F7F5]/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="pl-4 sm:pl-6 md:pl-8 flex items-center h-full">
            <span className="font-swiss font-bold tracking-tighter text-lg sm:text-xl">
              KODAGENT<span className="text-[#D02121]">.</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-12 font-swiss text-xs font-medium tracking-widest uppercase">
            <a
              href="#problem"
              className="hover:text-[#D02121] transition-colors"
            >
              The Trap
            </a>
            <a
              href="#solution"
              className="hover:text-[#D02121] transition-colors"
            >
              The Solution
            </a>
            <a href="#book" className="hover:text-[#D02121] transition-colors">
              The Book
            </a>
            <a href="/guide" className="hover:text-[#D02121] transition-colors">
              Guide
            </a>
            <a
              href="#pricing"
              className="hover:text-[#D02121] transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center pr-6 md:pr-8">
            <button
              type="button"
              className="bg-[#111] text-white px-4 lg:px-5 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[#D02121] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
            >
              Get Access
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden pr-4 sm:pr-6 h-full flex items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-inset"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Stang meny" : "Oppna meny"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <HiOutlineX className="w-6 h-6" aria-hidden="true" />
            ) : (
              <HiOutlineMenu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#F7F7F5] pt-16 px-6 font-swiss md:hidden"
          onClick={() => setIsMenuOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setIsMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav className="flex flex-col gap-6 text-xl font-bold pt-4">
            <a href="#problem" className="py-2 border-b border-gray-200">
              The Trap
            </a>
            <a href="#solution" className="py-2 border-b border-gray-200">
              The Solution
            </a>
            <a href="#book" className="py-2 border-b border-gray-200">
              The Book
            </a>
            <a href="/guide" className="py-2 border-b border-gray-200">
              Guide
            </a>
            <a href="#pricing" className="py-2 border-b border-gray-200">
              Pricing
            </a>
            <button
              type="button"
              className="mt-4 bg-[#111] text-white px-6 py-4 text-sm font-bold uppercase tracking-widest w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
            >
              Get Access
            </button>
          </nav>
        </div>
      )}

      {/* --- Hero Section --- */}
      <main id="main-content">
        <section className="border-b border-gray-200 relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[70vh] md:min-h-[80vh]">
            {/* Left: Value Prop */}
            <div className="col-span-1 md:col-span-7 p-6 sm:p-8 md:p-12 lg:p-16 xl:pl-[calc((100vw-1440px)/2+4rem)] flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-200 relative">
              <div className="swiss-grid-bg absolute inset-0 opacity-20 pointer-events-none" />

              <div className="relative z-10 max-w-2xl">
                <h1 className="font-swiss font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tighter mb-6 sm:mb-8">
                  AI Speed. <br />
                  Swedish <br />
                  <span className="text-gray-400">Accountability.</span>
                </h1>

                <p className="font-serif text-base sm:text-lg md:text-xl text-gray-600 max-w-md leading-relaxed mb-8 sm:mb-10">
                  The antidote to vibe coding chaos. We provide the Swiss-army
                  knife of AI agents, backed by a human expert who actually
                  reads the code.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <button
                    type="button"
                    className="bg-[#111] text-white px-6 sm:px-8 py-3 sm:py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#D02121] transition-colors flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
                  >
                    Start Building{" "}
                    <HiOutlineArrowRight
                      className="w-4 h-4"
                      aria-hidden="true"
                    />
                  </button>
                  <div className="flex items-center gap-2">
                    <RedPen>Now accepting 5 beta clients</RedPen>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: The Metaphor */}
            <div className="col-span-1 md:col-span-5 bg-[#EAEAEA] flex flex-col relative min-h-[300px] md:min-h-0">
              <div className="flex-1 p-6 sm:p-10 flex items-center justify-center relative overflow-hidden">
                {/* Abstract visualization */}
                <div className="absolute inset-0 bg-white grid grid-cols-6 grid-rows-6">
                  {[...Array(36)].map((_, i) => (
                    <div
                      key={`grid-${i.toString()}`}
                      className="border-[0.5px] border-gray-100"
                    />
                  ))}
                </div>

                <div className="relative z-10 bg-white p-4 sm:p-6 shadow-2xl border border-gray-200 max-w-[280px] sm:max-w-xs w-full">
                  <div className="font-mono text-xs text-gray-400 mb-2 border-b pb-2">
                    /logs/production_error.log
                  </div>
                  <div className="font-mono text-xs text-red-500 mb-4">
                    TypeError: undefined is not a function
                    <br />
                    at VibeCodedComponent.js:402
                  </div>
                  <div className="absolute -right-4 sm:-right-6 -bottom-4 sm:-bottom-6 bg-[#FFFFE0] p-3 sm:p-4 shadow-md rotate-3 border border-gray-200">
                    <RedPen className="text-base sm:text-lg rotate-0">
                      I&apos;ll fix this. <br /> - Johan
                    </RedPen>
                  </div>
                </div>
              </div>
              <div className="bg-[#111] text-white p-4 sm:p-6">
                <p className="font-swiss text-xs uppercase tracking-widest mb-1 text-gray-500">
                  Current Status
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#D02121] rounded-full animate-pulse" />
                  <span className="font-bold text-sm">30+ Agents Online</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Problem Section: The Vibe Coding Trap --- */}
        <section id="problem" className="border-b border-gray-200 bg-white">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12">
            <div className="col-span-1 md:col-span-4 p-6 sm:p-8 md:p-12 border-b md:border-b-0 md:border-r border-gray-200">
              <SectionLabel number="01" title="The Problem" />
              <h2 className="font-swiss font-bold text-2xl sm:text-3xl md:text-4xl leading-tight mb-4 sm:mb-6">
                The Vibe Coding Trap
              </h2>
              <p className="font-serif text-gray-600 leading-relaxed text-sm sm:text-base">
                AI tools like Cursor and Lovable are incredible for prototypes.
                But when complexity increases, the &quot;vibe&quot; breaks. You
                get contradictory code, &quot;branch chaos&quot;, and a product
                you can&apos;t ship.
              </p>
            </div>
            <div className="col-span-1 md:col-span-8 grid grid-cols-1 sm:grid-cols-2">
              <div className="p-8 sm:p-12 border-b sm:border-b-0 sm:border-r border-gray-200 bg-[#FAFAFA]">
                <div className="mb-4 sm:mb-6 text-gray-400">
                  <HiOutlineExclamation
                    className="w-7 h-7 sm:w-8 sm:h-8"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-swiss font-bold text-base sm:text-lg mb-2">
                  The &quot;Almost Right&quot; Limit
                </h3>
                <p className="font-serif text-sm text-gray-600 mb-4">
                  66% of developers spend more time fixing AI code than they
                  saved writing it.
                </p>
                <RedPen>You are here</RedPen>
              </div>
              <div className="p-8 sm:p-12">
                <div className="mb-4 sm:mb-6 text-[#111]">
                  <HiOutlineShieldCheck
                    className="w-7 h-7 sm:w-8 sm:h-8"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-swiss font-bold text-base sm:text-lg mb-2">
                  The Kodagent Standard
                </h3>
                <p className="font-serif text-sm text-gray-600">
                  Structured evaluation. We don&apos;t just generate candidates;
                  we verify them against enterprise standards (SAS, IKEA,
                  Ericsson).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- The Book Section --- */}
        <section
          id="book"
          className="bg-[#111] text-white border-b border-gray-800"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12">
            <div className="col-span-1 md:col-span-5 p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-800">
              <div className="inline-block border border-white/20 px-3 py-1 text-[10px] uppercase tracking-widest font-swiss mb-4 sm:mb-6 self-start">
                The Manual
              </div>
              <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">
                &quot;Thinking With AI&quot;
              </h2>
              <h3 className="font-swiss font-bold text-lg sm:text-xl mb-6 sm:mb-8 text-gray-400">
                How to Avoid Cognitive Offloading
              </h3>
              <p className="font-swiss text-sm text-gray-400 leading-relaxed mb-8 sm:mb-10 max-w-md">
                106 pages on calibrated reasoning. The book argues that AI tools
                generate candidates, but humans must evaluate them. This is the
                philosophy behind Kodagent.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#D02121] hover:text-white transition-colors w-full sm:w-auto text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D02121] focus:ring-offset-2"
                >
                  Download Free PDF
                </button>
                <span className="font-swiss text-xs text-gray-500">
                  Read first. Hire later.
                </span>
              </div>
            </div>
            <div className="col-span-1 md:col-span-7 bg-[#1a1a1a] relative flex items-center justify-center p-8 sm:p-12 overflow-hidden min-h-[350px] md:min-h-[450px]">
              {/* Visual representation of the book */}
              <div className="relative w-56 sm:w-64 h-72 sm:h-80 bg-[#F7F7F5] shadow-2xl flex flex-col p-4 sm:p-6 items-center text-center rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex-1 flex flex-col justify-center items-center w-full border border-black/10">
                  <span className="font-swiss text-[10px] uppercase tracking-widest mb-4 text-black">
                    Johan Öhman Saldes
                  </span>
                  <h4 className="font-serif text-xl sm:text-2xl text-black leading-none mb-1">
                    Thinking
                  </h4>
                  <h4 className="font-serif text-xl sm:text-2xl text-black leading-none mb-1 italic">
                    With
                  </h4>
                  <h4 className="font-serif text-xl sm:text-2xl text-black leading-none">
                    AI
                  </h4>
                </div>
                <div className="w-full pt-4 border-t border-black/10 flex justify-between items-end">
                  <span className="text-[9px] font-swiss text-gray-500">
                    First Edition
                  </span>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#D02121]" />
                </div>
              </div>

              <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10">
                <RedPen className="text-white/80 text-xl sm:text-2xl">
                  &quot;The Theory&quot;
                </RedPen>
              </div>
            </div>
          </div>
        </section>

        {/* --- Solution / Agents Grid --- */}
        <section id="solution" className="border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto p-6 sm:p-8 md:p-12 pb-0">
            <SectionLabel number="02" title="The Tool Kit" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
              <h2 className="font-swiss font-bold text-2xl sm:text-3xl md:text-4xl max-w-xl">
                30+ Specialized Agents. <br />
                <span className="font-serif italic font-normal text-gray-500">
                  Managed by one expert.
                </span>
              </h2>
              <div className="font-swiss text-xs text-left md:text-right">
                <div className="text-gray-400 uppercase tracking-widest mb-1">
                  System Status
                </div>
                <div>All Systems Operational</div>
              </div>
            </div>
          </div>

          {/* The Grid of Agents */}
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-gray-200">
            <AgentCard
              icon={HiOutlineTemplate}
              title="Frontend Architect"
              description="React, Next.js, Vue. Built with accessibility (a11y) as a first principle, not an afterthought."
              badge="Style: Precision"
            />
            <AgentCard
              icon={HiOutlineDatabase}
              title="Backend Core"
              description="Node.js, Go, Rust. Optimized for scale using lessons learned at IKEA and Ericsson."
              badge="Style: Robust"
            />
            <AgentCard
              icon={HiOutlineChip}
              title="DevOps Handler"
              description="Docker, Kubernetes, Terraform. We set up the pipeline so you don't have to fight config files."
            />
            <AgentCard
              icon={HiOutlineSearch}
              title="QA Sentry"
              description="Automated testing and security scanning. Catches the bugs that 'vibe coding' misses."
            />
            <AgentCard
              icon={HiOutlineCode}
              title="E-commerce Template"
              description="Pre-built structure for high-conversion retail. Not a generic theme, a sales engine."
              badge="Ready to deploy"
            />
            <AgentCard
              icon={HiOutlineDocumentText}
              title="Figma Reader"
              description="Translates design files directly into component structure with pixel-perfect accuracy."
            />
            <div className="col-span-1 sm:col-span-2 bg-[#F9F9F9] p-6 sm:p-8 border-b sm:border-r border-gray-200 flex flex-col justify-center items-center text-center">
              <div className="mb-4">
                <RedPen className="text-2xl sm:text-3xl">
                  And the Human Backup
                </RedPen>
              </div>
              <p className="font-serif text-gray-600 max-w-sm text-sm">
                When the agents get stuck (and they will), you have direct
                access to a Swedish senior developer. No chatbots. No tickets
                into the void.
              </p>
            </div>
          </div>
        </section>

        {/* --- Pricing Section --- */}
        <section id="pricing" className="border-b border-gray-200 bg-white">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
            <div className="col-span-1 lg:col-span-3 p-6 sm:p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-200">
              <SectionLabel number="03" title="Investment" />
              <h2 className="font-swiss font-bold text-2xl sm:text-3xl mb-4 sm:mb-6">
                Simple, transparent pricing.
              </h2>
              <p className="font-serif text-gray-600 text-sm mb-6 sm:mb-8">
                Choose between pure access or managed support. Cancel anytime.
              </p>
              <div className="font-swiss text-xs text-gray-400">
                <p className="uppercase tracking-widest mb-2">Currency</p>
                <p>SEK (Swedish Krona)</p>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              <PricingCard
                tier="Solo"
                price="2,900"
                description="For self-starters who need the tools but not the hand-holding."
                features={[
                  "Access to 30+ Agents",
                  "All Templates",
                  "Documentation",
                  "Community Access",
                ]}
              />
              <PricingCard
                tier="Pro"
                price="5,900"
                description="The sweet spot. Agents plus async expert support when you get stuck."
                highlight={true}
                features={[
                  "Everything in Solo",
                  "Hosted Environment",
                  "Async Human Support",
                  "Code Reviews",
                ]}
              />
              <PricingCard
                tier="Business"
                price="9,900"
                description="Full peace of mind for revenue-generating businesses."
                features={[
                  "Everything in Pro",
                  "Priority Support",
                  "Architecture Consulting",
                  "Emergency Fixes",
                ]}
              />
            </div>
          </div>
        </section>

        {/* --- Founder / About Section --- */}
        <section className="bg-[#F7F7F5] border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 sm:p-12 md:p-16 lg:p-20 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-center">
              <SectionLabel number="04" title="The Architect" />
              <h2 className="font-swiss font-bold text-2xl sm:text-3xl mb-6 sm:mb-8">
                &quot;I sell my experience so you don&apos;t have to learn the
                hard way.&quot;
              </h2>
              <div className="space-y-4 sm:space-y-6 font-serif text-gray-600 leading-relaxed max-w-md text-sm sm:text-base">
                <p>
                  I am Johan Öhman Saldes. With 15+ years at companies like{" "}
                  <span className="font-swiss font-bold text-black text-xs uppercase mx-1">
                    SAS
                  </span>
                  ,{" "}
                  <span className="font-swiss font-bold text-black text-xs uppercase mx-1">
                    IKEA
                  </span>
                  , and{" "}
                  <span className="font-swiss font-bold text-black text-xs uppercase mx-1">
                    Ericsson
                  </span>
                  , I&apos;ve seen what breaks in production.
                </p>
                <p>
                  As a university lecturer, I&apos;ve taught hundreds of
                  students how to code. I know exactly where beginners get
                  stuck.
                </p>
                <p>
                  Kodagent is my answer to the AI hype: <br />
                  <span className="text-[#111] italic font-medium">
                    Use the robots, but trust the human.
                  </span>
                </p>
              </div>

              <div className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-gray-200 flex flex-col sm:flex-row gap-4 sm:gap-8 font-swiss text-xs font-bold uppercase tracking-widest">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#D02121] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href="mailto:kontakt@kodagent.se"
                  className="flex items-center gap-2 hover:text-[#D02121] transition-colors"
                >
                  <HiOutlineMail className="w-4 h-4" aria-hidden="true" /> Email
                </a>
              </div>
            </div>
            <div className="bg-[#E5E5E5] relative min-h-[350px] sm:min-h-[400px]">
              {/* Abstract representation of the founder/office */}
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="w-56 sm:w-64 h-56 sm:h-64 border-[1px] border-[#111] bg-[#F7F7F5] p-4 sm:p-6 relative shadow-lg">
                  <div className="absolute -top-3 -left-3 bg-[#D02121] text-white px-2 py-1 font-swiss text-[10px] uppercase">
                    Status: Online
                  </div>
                  <div className="h-full flex flex-col justify-between font-mono text-[10px] text-gray-500">
                    <div>
                      {"// Johan.config"}
                      <br /> Experience: 15_Years;
                      <br /> Location: Sweden;
                      <br /> Role: Architect;
                    </div>
                    <div className="text-center opacity-20">
                      <HiOutlineTerminal
                        className="w-12 h-12 mx-auto sm:w-16 sm:h-16"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="border-t pt-2">{">"} Awaiting Input...</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-[#111] text-white py-12 sm:py-16 md:py-20 border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          <div className="col-span-2">
            <span className="font-swiss font-bold tracking-tighter text-xl sm:text-2xl block mb-4 sm:mb-6">
              KODAGENT<span className="text-[#D02121]">.</span>
            </span>
            <p className="font-serif text-gray-500 max-w-xs mb-6 sm:mb-8 text-sm">
              Industrial grade AI development for Swedish business.
            </p>
            <div className="font-swiss text-[10px] uppercase tracking-widest text-gray-600">
              © 2025 Kodagent AB. Gothenburg, Sweden.
            </div>
          </div>

          <div>
            <h4 className="font-swiss text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6 text-gray-400">
              Sitemap
            </h4>
            <ul className="space-y-3 sm:space-y-4 font-swiss text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-white transition-colors">
                  The Book
                </a>
              </li>
              <li>
                <a href="/guide" className="hover:text-white transition-colors">
                  Prompt Guide
                </a>
              </li>
              <li>
                <a
                  href="#solution"
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-swiss text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6 text-gray-400">
              Legal
            </h4>
            <ul className="space-y-3 sm:space-y-4 font-swiss text-sm text-gray-300">
              <li>
                <a
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/cookies"
                  className="hover:text-white transition-colors"
                >
                  Cookie Settings
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
