"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";

const featuredProject = {
  title: "AI-Based Career & Education Path Recommender",
  category: "Featured Project · Data Science & Full-Stack ML",
  description:
    "Preprocessed 1,423 user profiles across 15 career categories and trained a Random Forest classifier achieving ~87% validated accuracy. Built and deployed a production web app (data → model → live product) backed by a 3-module explainable pipeline (preprocessor.py, recommender.py, explainer.py) so non-technical users can clearly interpret every recommendation.",
  stats: [
    { value: "1,423", label: "Profiles Preprocessed" },
    { value: "15", label: "Target Categories" },
    { value: "~87%", label: "Validated Accuracy" },
    { value: "3", label: "Pipeline Modules" },
  ],
  tech: [
    "Python",
    "scikit-learn",
    "Random Forest",
    "Pandas",
    "NumPy",
    "Flask",
    "Render",
  ],
  liveUrl: "https://ai-career-harsh.onrender.com",
  githubUrl: "https://github.com/harshsharma991",
};

const dataCaseStudies = [
  {
    id: 1,
    category: "Data Engineering & AI · NeGD, MeitY",
    title: "MyBharat Quiz Forensics & 8th CPC Sentiment Workflows",
    description:
      "Built 2 Python-based analytical workflows leveraging Amazon Redshift and AWS EC2 to detect anomalies in quiz submissions and extract sentiment insights using LLMs, LangChain, and LangGraph.",
    metrics: [
      { value: "2", label: "AI Workflows" },
      { value: "EC2", label: "Cloud Compute" },
      { value: "LLM", label: "LangGraph" },
    ],
    tech: ["Python", "SQL", "Amazon Redshift", "AWS EC2", "LangChain", "LangGraph"],
  },
  {
    id: 2,
    category: "BI & Data Modelling · NeGD, MeitY",
    title: "GeM & SMAP Vessel Approval KPI Dashboards",
    description:
      "Performed large-scale cleaning, EDA, and validation before designing interactive Power BI dashboards with DAX measures and structured data models for 2 national government initiatives.",
    metrics: [
      { value: "2", label: "Gov Initiatives" },
      { value: "DAX", label: "Data Model" },
      { value: "EDA", label: "Validated" },
    ],
    tech: ["Power BI", "DAX", "SQL", "Pandas", "NumPy", "KPI Reporting"],
  },
  {
    id: 3,
    category: "Business Analytics · Kare Ons Herbal",
    title: "Sales, Product & Inventory Performance Analytics",
    description:
      "Engineered recurring Power BI dashboards and Excel analysis pipelines covering 4 business KPI domains — performance, sales trends, product metrics, and inventory — alongside product-listing consistency audits.",
    metrics: [
      { value: "4", label: "KPI Domains" },
      { value: "9 mo", label: "Engagement" },
      { value: "BI", label: "Excel + PBI" },
    ],
    tech: ["Power BI", "MS Excel", "Data Cleaning", "KPI Reporting"],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 px-5 sm:px-6 lg:px-8 border-t border-[#CBBBA7] bg-[#EBE1D3]/45"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#7A4626] uppercase mb-2.5">
              04 / Data Projects &amp; Case Studies
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#21150F]">
              Impact backed by numbers
            </h2>
          </div>
          <a
            href="https://github.com/harshsharma991"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#433227] hover:text-[#21150F] transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            GitHub repositories
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Featured ML Project Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-[#FDFAF6] border border-[#AE9A84] p-7 sm:p-9 mb-6 shadow-[0_14px_40px_-24px_rgba(33,21,15,0.28)]"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7A4626]">
                {featuredProject.category}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#21150F] leading-tight">
                {featuredProject.title}
              </h3>
              <p className="text-[#433227] text-sm sm:text-base leading-relaxed">
                {featuredProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#EFE6D9] border border-[#D7C7B4] text-[#21150F] text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#21150F] hover:bg-[#3F291D] text-[#FBF8F3] text-sm font-semibold transition-colors shadow-sm"
                >
                  Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#AE9A84] hover:bg-[#EBE1D3] text-[#21150F] text-sm font-semibold transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>

            {/* High-Contrast Numbers Snapshot Card */}
            <div className="lg:col-span-4 rounded-xl bg-[#1D140F] text-[#FBF8F3] p-6 space-y-5 border border-[#3E2B20]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4C07A]">
                Verified Metrics
              </p>
              <div className="grid grid-cols-2 gap-4">
                {featuredProject.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-lg bg-[#2A1D16] border border-[#3E2B20] p-3.5"
                  >
                    <div className="font-display text-2xl font-bold text-[#FBF8F3] leading-none">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-[#E5D5C3] mt-1.5 leading-snug">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[11px] text-[#B7E4A6]">
                preprocessor · recommender · explainer
              </p>
            </div>
          </div>
        </motion.article>

        {/* 3 Real Data Analytics, Engineering & AI Case Studies */}
        <div className="grid lg:grid-cols-3 gap-5">
          {dataCaseStudies.map((study, i) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl bg-[#FDFAF6] border border-[#CBBBA7] p-6 flex flex-col justify-between hover:border-[#7A4626] transition-colors"
            >
              <div className="space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7A4626]">
                  {study.category}
                </p>
                <h3 className="text-lg font-bold text-[#21150F] leading-snug">
                  {study.title}
                </h3>

                {/* Number Strip inside each Case Study */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E2D6C7]">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-lg font-bold text-[#21150F] leading-none">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-medium text-[#634D3E] mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-[#433227] text-sm leading-relaxed">
                  {study.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[#E2D6C7]">
                {study.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] font-medium text-[#433227] bg-[#EFE6D9] px-2.5 py-0.5 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
