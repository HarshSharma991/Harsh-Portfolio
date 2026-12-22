"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    role: "Technical Intern – Data Analytics",
    company: "National e-Governance Division (NeGD), MeitY",
    sub: "Ministry of Electronics & Information Technology, Govt. of India",
    period: "July 2026 – Present",
    current: true,
    metrics: ["2 BI Initiatives", "2 AI/LLM Workflows", "AWS + Redshift"],
    bullets: [
      "Performed large-scale data analysis, cleaning, EDA, and validation using Python, Pandas, NumPy, SQL, and Amazon Redshift.",
      "Developed interactive Power BI dashboards using DAX, data modelling, and KPI reporting for 2 government initiatives: GeM (Government e-Marketplace) and SMAP Vessel Approval.",
      "Built 2 Python-based analytical workflows — MyBharat Quiz forensic analysis and 8th CPC sentiment analysis — using AWS EC2, LLMs, LangChain, and LangGraph for anomaly detection and AI-driven insights.",
    ],
  },
  {
    id: 2,
    role: "Data Analyst",
    company: "Kare Ons Herbal",
    sub: "Business & Retail Analytics",
    period: "September 2025 – May 2026",
    current: false,
    metrics: ["4 KPI Domains", "Power BI + Excel", "9 Months"],
    bullets: [
      "Developed interactive Power BI dashboards and KPI reports tracking 4 core domains: business performance, sales trends, product performance, and inventory metrics.",
      "Cleaned, organized, and analyzed recurring business datasets using Excel, translating findings into clear operational insights.",
      "Audited the company website and product listings to detect data inconsistencies and ensure accurate downstream reporting.",
    ],
  },
  {
    id: 3,
    role: "Web Development Intern",
    company: "Prodigy InfoTech",
    sub: "Supporting Frontend & Deployment Experience",
    period: "May – July 2025",
    current: false,
    metrics: ["3 Apps Deployed", "End-to-End"],
    bullets: [
      "Independently designed, built, and deployed 3 responsive web applications end-to-end from UI design to live hosting (supporting foundation for deploying ML web apps like Flask + Render).",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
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
            03 / Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#21150F]">
            Work history &amp; measurable scope
          </h2>
        </motion.div>

        <div className="divide-y divide-[#CBBBA7] border-t border-b border-[#CBBBA7]">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="py-9 grid lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-3 space-y-2.5">
                <p className="font-mono text-xs font-semibold text-[#574235]">{exp.period}</p>
                {exp.current && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E5DBCE] border border-[#AE9A84] text-[#21150F] text-[11px] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#4E7A3E]" />
                    Current
                  </span>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.metrics.map((m) => (
                    <span
                      key={m}
                      className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EFE6D9] border border-[#D7C7B4] text-[#7A4626]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-9 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#21150F]">{exp.role}</h3>
                  <p className="text-[#7A4626] font-semibold text-sm mt-0.5">
                    {exp.company}
                  </p>
                  {exp.sub && (
                    <p className="text-[#634D3E] text-xs mt-0.5">{exp.sub}</p>
                  )}
                </div>

                <ul className="space-y-2.5">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[#433227] leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7A4626] flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
