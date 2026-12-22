"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Briefcase,
  Sparkles,
  Database,
  BarChart3,
  ArrowRight,
} from "lucide-react";

type TabId = "experience" | "stack" | "metrics";

const tabs: { id: TabId; label: string; ext: string; icon: React.ReactNode }[] = [
  {
    id: "experience",
    label: "Data Roles",
    ext: "SQL",
    icon: <Briefcase className="w-3.5 h-3.5" />,
  },
  {
    id: "stack",
    label: "Data Stack",
    ext: "PY",
    icon: <Database className="w-3.5 h-3.5" />,
  },
  {
    id: "metrics",
    label: "Key Metrics",
    ext: "JSON",
    icon: <BarChart3 className="w-3.5 h-3.5" />,
  },
];

const internshipRows = [
  { role: "Data Analytics Intern", org: "NeGD, MeitY", period: "2026 – Now", active: true },
  { role: "Data Analyst", org: "Kare Ons Herbal", period: "2025 – 2026", active: false },
];

const highlights = [
  {
    icon: <Briefcase className="w-4 h-4" />,
    label: "Target Roles",
    text: "Data Analyst · Data Scientist · Data Engineer",
  },
  {
    icon: <Sparkles className="w-4 h-4" />,
    label: "Core Impact",
    text: "2 GovTech BI initiatives · 2 AI/LLM workflows · 4 business KPI domains",
  },
  {
    icon: <GraduationCap className="w-4 h-4" />,
    label: "Education",
    text: "B.Tech CSE, Amity University, Noida (2022–2026) · CGPA: 8.06",
  },
  {
    icon: <MapPin className="w-4 h-4" />,
    label: "Location",
    text: "India · Open to Remote & Hybrid Roles",
  },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<TabId>("experience");

  return (
    <section
      id="about"
      className="py-24 px-5 sm:px-6 lg:px-8 border-t border-[#CBBBA7]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-[#7A4626] uppercase mb-2.5">
            01 / About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#21150F] max-w-2xl leading-tight">
            Focused on measurable outcomes from raw data to decisions.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive Snapshot Explorer — Clear External Controls Above Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Interactive data profile"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EBE1D3] border border-[#CBBBA7]"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#FBF8F3]"
                          : "text-[#433227] hover:text-[#21150F] hover:bg-[#E1D4C3]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutExplorerTab"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#21150F] shadow-sm"
                        />
                      )}
                      <span className="relative flex items-center gap-1.5">
                        {tab.icon}
                        <span>{tab.label}</span>
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                            isActive
                              ? "bg-[#3C2A1F] text-[#F4C07A]"
                              : "bg-[#DFD2C0] text-[#634D3E]"
                          }`}
                        >
                          {tab.ext}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#634D3E]">
                Interactive <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            {/* High-Contrast Espresso Code / Data Card */}
            <div className="rounded-2xl bg-[#1D140F] border border-[#3E2B20] shadow-[0_22px_50px_-20px_rgba(33,21,15,0.42)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#3A281E] bg-[#160F0B]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E07A5F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4C07A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9CC68A]" />
                </div>
                <span className="font-mono text-[11px] font-medium text-[#E5D5C3]">
                  {activeTab === "experience"
                    ? "data_roles.sql"
                    : activeTab === "stack"
                    ? "data_stack.py"
                    : "key_metrics.json"}
                </span>
              </div>

              <div className="p-5 sm:p-6 min-h-[268px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === "experience" && (
                    <motion.div
                      key="experience"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <pre className="font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-[#FBF8F3]">
                        <span className="text-[#F4C07A] font-semibold">SELECT</span>{" "}
                        role, org, period{"\n"}
                        <span className="text-[#F4C07A] font-semibold">FROM</span>{" "}
                        <span className="text-[#F2A07B]">experience</span>{"\n"}
                        <span className="text-[#F4C07A] font-semibold">WHERE</span>{" "}
                        domain = <span className="text-[#B7E4A6]">&apos;Data&apos;</span>{"\n"}
                        <span className="text-[#F4C07A] font-semibold">ORDER BY</span>{" "}
                        start_date{" "}
                        <span className="text-[#F4C07A] font-semibold">DESC</span>;
                      </pre>

                      <div className="rounded-xl border border-[#463125] overflow-hidden bg-[#241913]">
                        <div className="grid grid-cols-12 px-3.5 py-2 bg-[#2F2018] font-mono text-[11px] font-semibold text-[#F4C07A] border-b border-[#463125]">
                          <span className="col-span-5">ROLE</span>
                          <span className="col-span-4">ORG</span>
                          <span className="col-span-3 text-right">PERIOD</span>
                        </div>
                        <div className="divide-y divide-[#39271D]">
                          {internshipRows.map((row) => (
                            <div
                              key={row.org}
                              className="grid grid-cols-12 items-center px-3.5 py-3 text-xs text-[#FBF8F3]"
                            >
                              <span className="col-span-5 font-medium pr-2 flex items-center gap-2">
                                {row.active && (
                                  <span className="w-2 h-2 rounded-full bg-[#9CC68A] flex-shrink-0" />
                                )}
                                <span className="truncate">{row.role}</span>
                              </span>
                              <span className="col-span-4 text-[#E8D8C8] truncate pr-2">
                                {row.org}
                              </span>
                              <span className="col-span-3 text-right font-mono text-[11px] text-[#D7C4B2]">
                                {row.period}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "stack" && (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <pre className="font-mono text-xs sm:text-[13px] leading-7 overflow-x-auto text-[#FBF8F3]">
                        <span className="text-[#F2A07B] font-semibold">data_stack</span> = {"{\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;analytics&quot;</span>: [
                        <span className="text-[#B7E4A6]">&quot;Power BI&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;DAX&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Tableau&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Excel&quot;</span>],{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;engineering&quot;</span>: [
                        <span className="text-[#B7E4A6]">&quot;Python&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;SQL&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Pandas&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Redshift&quot;</span>],{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;science_ai&quot;</span>: [
                        <span className="text-[#B7E4A6]">&quot;Scikit-learn&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;LLMs&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;LangChain&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;LangGraph&quot;</span>],{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;cloud&quot;</span>: [
                        <span className="text-[#B7E4A6]">&quot;AWS EC2&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Flask&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Render&quot;</span>,{" "}
                        <span className="text-[#B7E4A6]">&quot;Git&quot;</span>]{"\n"}
                        {"}"}
                      </pre>
                    </motion.div>
                  )}

                  {activeTab === "metrics" && (
                    <motion.div
                      key="metrics"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <pre className="font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto text-[#FBF8F3]">
                        {"{\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;ml_profiles_processed&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">1423</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;target_categories&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">15</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;validated_accuracy&quot;</span>:{" "}
                        <span className="text-[#F2A07B]">&quot;~87%&quot;</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;ml_pipeline_modules&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">3</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;govtech_bi_initiatives&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">2</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;ai_llm_workflows&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">2</span>,{"\n"}
                        {"  "}<span className="text-[#F4C07A]">&quot;btech_cgpa&quot;</span>:{" "}
                        <span className="text-[#9CC68A] font-semibold">8.06</span>{"\n"}
                        {"}"}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-4 mt-4 border-t border-[#3A281E] flex items-center justify-between font-mono text-[11px] text-[#D7C4B2]">
                  <span>
                    {activeTab === "experience"
                      ? "2 dedicated data roles returned"
                      : activeTab === "stack"
                      ? "16 core data & AI tools"
                      : "7 verified resume metrics"}
                  </span>
                  <span className="text-[#9CC68A]">● live snapshot</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Structured Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6 space-y-6 lg:pt-12"
          >
            <div className="space-y-4 text-[#433227] text-sm sm:text-base leading-relaxed">
              <p className="text-[#21150F] text-base sm:text-lg font-medium leading-relaxed">
                I&apos;m a B.Tech Computer Science graduate (8.06 CGPA) with hands-on
                experience in <span className="text-[#7A4626] font-semibold">Data Analytics, Data Science, and Data Engineering</span>{" "}
                across government and business environments.
              </p>
              <p>
                Currently at the{" "}
                <span className="text-[#21150F] font-semibold">
                  National e-Governance Division (NeGD), MeitY
                </span>
                , and previously Data Analyst at{" "}
                <span className="text-[#21150F] font-semibold">Kare Ons Herbal</span>.
                I focus on large-scale data cleaning, Amazon Redshift &amp; SQL analysis,
                Power BI KPI dashboards, ML modelling, and LLM-powered workflows.
              </p>
            </div>

            <div className="pt-4 border-t border-[#CBBBA7] divide-y divide-[#DDD1C2]">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-3 items-center"
                >
                  <div className="sm:col-span-4 flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#634D3E]">
                    <span className="text-[#7A4626]">{item.icon}</span>
                    {item.label}
                  </div>
                  <div className="sm:col-span-8 text-xs sm:text-sm font-medium text-[#21150F]">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
