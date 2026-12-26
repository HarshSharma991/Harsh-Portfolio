"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Mail, MapPin, Database } from "lucide-react";
import Image from "next/image";
import {
  GitHubIcon,
  LinkedInIcon,
  PowerBIIcon,
  PythonIcon,
  AwsIcon,
} from "@/components/BrandIcons";

const keyStats = [
  { value: "1,423", label: "Profiles Modeled" },
  { value: "~87%", label: "ML Accuracy" },
  { value: "3", label: "Industry Roles" },
  { value: "8.06", label: "B.Tech CGPA" },
];

const coreFocus = [
  { label: "Power BI · DAX", icon: <PowerBIIcon className="w-3.5 h-3.5 text-[#7A4626]" /> },
  { label: "Python · Pandas", icon: <PythonIcon className="w-3.5 h-3.5 text-[#7A4626]" /> },
  { label: "SQL · Redshift", icon: <Database className="w-3.5 h-3.5 text-[#7A4626]" /> },
  { label: "AWS · EC2", icon: <AwsIcon className="w-4 h-4 text-[#7A4626]" /> },
];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative pt-20 pb-8 lg:pt-24 lg:pb-10 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column — Balanced Above-the-Fold Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-5"
          >
            {/* Status & Role Eyebrow */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBE1D3] border border-[#CBBBA7] text-[#21150F] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#4E7A3E]" />
                Open to Data Analyst, DS &amp; DE Roles
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#634D3E]">
                <MapPin className="w-3.5 h-3.5 text-[#7A4626]" />
                India · Remote / Hybrid
              </span>
            </div>

            {/* Name & Subtitle */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-bold text-[#21150F] leading-[1.04] tracking-tight">
                Harsh Sharma
              </h1>
              <p className="text-base sm:text-lg xl:text-xl font-semibold text-[#7A4626]">
                Data Analytics · Data Science · Data Engineering
              </p>
            </div>

            {/* Crisp Value Statement */}
            <p className="text-[#433227] text-sm sm:text-[15.5px] leading-relaxed max-w-xl">
              Technical Intern – Data Analytics at{" "}
              <span className="text-[#21150F] font-semibold">NeGD / MeitY (Govt. of India)</span>.
              Building validated data pipelines, Power BI KPI dashboards, ML models, and
              LLM analytical workflows across government and business environments.
            </p>

            {/* Primary Focus Tags */}
            <div className="flex flex-wrap gap-2">
              {coreFocus.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDFAF6] border border-[#CBBBA7] text-[#21150F] font-mono text-[11px] font-medium shadow-[0_1px_2px_rgba(33,21,15,0.04)]"
                >
                  {item.icon}
                  {item.label}
                </span>
              ))}
            </div>

            {/* CTAs + Authentic Brand Social Icons */}
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#21150F] hover:bg-[#3F291D] text-[#FBF8F3] text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                View Projects
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FDFAF6] hover:bg-[#EBE1D3] border border-[#AE9A84] text-[#21150F] text-sm font-semibold transition-colors cursor-pointer"
              >
                Contact Me
              </button>
              <div className="flex items-center gap-1.5 pl-1 sm:pl-3 sm:border-l sm:border-[#CBBBA7]">
                <a
                  href="https://github.com/harshsharma991"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full text-[#433227] hover:text-[#21150F] hover:bg-[#EBE1D3] transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GitHubIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="https://linkedin.com/in/harshsharma991"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full text-[#433227] hover:text-[#21150F] hover:bg-[#EBE1D3] transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="w-[17px] h-[17px]" />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sharmaharsh9810@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full text-[#433227] hover:text-[#21150F] hover:bg-[#EBE1D3] transition-colors"
                  aria-label="Email"
                  title="Email"
                >
                  <Mail className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>

            {/* Integrated Compact KPI Row — Guaranteed Above the Fold */}
            <div className="pt-4 border-t border-[#CBBBA7] grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              {keyStats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#21150F] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-[#634D3E] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Compact Full-Frame Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[350px] xl:max-w-[375px] rounded-2xl bg-[#EAE0D3] border border-[#C0AE99] shadow-[0_22px_55px_-24px_rgba(33,21,15,0.34)] overflow-hidden">
              <div className="relative aspect-[4/3.85] bg-gradient-to-b from-[#EFE7DC] via-[#EAE0D3] to-[#E2D4C3]">
                <Image
                  src="/profile.jpg"
                  alt="Harsh Sharma"
                  fill
                  sizes="(max-width: 1024px) 90vw, 375px"
                  className="object-cover object-top mix-blend-multiply contrast-[1.04]"
                  priority
                />
              </div>

              {/* Compact High-Contrast Espresso Caption Bar */}
              <div className="bg-[#1D140F] text-[#FBF8F3] px-4 py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#9CC68A] flex-shrink-0" />
                    <span className="text-xs font-semibold truncate">
                      NeGD / MeitY · Data Analytics
                    </span>
                  </div>
                  <p className="text-[11px] text-[#E0CFC0] pl-4 truncate">
                    Amity University, Noida · Class of 2026
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#F4C07A] flex-shrink-0">
                  IND
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
