"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Database } from "lucide-react";
import { PowerBIIcon, AwsIcon } from "@/components/BrandIcons";

const skillGroups = [
  {
    icon: <PowerBIIcon className="w-4 h-4" />,
    title: "Data Analytics & BI",
    description: "Interactive dashboards, KPI design, and decision-ready reporting.",
    skills: [
      "Power BI",
      "DAX",
      "MS Excel",
      "Tableau",
      "Data Visualization",
      "EDA",
      "KPI Reporting",
      "Data Validation",
    ],
  },
  {
    icon: <Database className="w-4 h-4" />,
    title: "Data Engineering & Processing",
    description: "Large-scale querying, cleaning, modelling, and structured pipelines.",
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Amazon Redshift",
      "Data Cleaning",
      "Data Modelling",
    ],
  },
  {
    icon: <BrainCircuit className="w-4 h-4" />,
    title: "Data Science & AI / ML",
    description: "Classification models, anomaly detection, and LLM analytical workflows.",
    skills: [
      "Scikit-learn",
      "Random Forest",
      "LLMs",
      "Generative AI",
      "LangChain",
      "LangGraph",
      "Anomaly Detection",
      "Sentiment Analysis",
    ],
  },
  {
    icon: <AwsIcon className="w-5 h-5" />,
    title: "Cloud & Deployment",
    description: "Cloud compute, model serving APIs, and reproducible version control.",
    skills: ["AWS EC2", "Amazon Redshift", "Flask", "Render", "Git"],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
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
              02 / Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#21150F]">
              Data &amp; AI toolkit
            </h2>
          </div>
          <p className="text-[#433227] text-sm max-w-md">
            Curated strictly around Data Analytics, Data Science, Data Engineering,
            and cloud AI workflows.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl bg-[#FDFAF6] border border-[#CBBBA7] p-6 sm:p-7 hover:border-[#7A4626]/60 transition-colors shadow-[0_2px_10px_-6px_rgba(33,21,15,0.08)]"
            >
              <div className="flex items-start gap-3.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#EBE1D3] border border-[#CBBBA7] flex items-center justify-center text-[#7A4626] flex-shrink-0">
                  {group.icon}
                </div>
                <div>
                  <h3 className="text-[#21150F] font-bold text-base leading-snug">
                    {group.title}
                  </h3>
                  <p className="text-[#634D3E] text-xs mt-0.5">{group.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-[#EFE6D9] border border-[#D7C7B4] text-[#21150F] text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
