"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  {
    id: 1,
    title: "Deloitte Australia Data Analytics Job Simulation",
    description:
      "Forensic data analysis simulation; built a Tableau dashboard and used Excel to classify business data and draw conclusions.",
    issuer: "Deloitte · Forage",
    year: "Sep 2025",
  },
  {
    id: 2,
    title: "AWS Fundamentals of Machine Learning and Artificial Intelligence",
    description: "",
    issuer: "Amazon Web Services",
    year: "",
  },
  {
    id: 3,
    title: "Cisco Networking Basics",
    description: "",
    issuer: "Cisco",
    year: "",
  },
  {
    id: 4,
    title: "Cisco Introduction to Packet Tracer",
    description: "",
    issuer: "Cisco",
    year: "",
  },
  {
    id: 5,
    title: "NPTEL Certification – Body Language: Key to Professional Success",
    description: "",
    issuer: "NPTEL / IIT",
    year: "",
  },
];

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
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
            05 / Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#21150F]">
            Credentials &amp; achievements
          </h2>
        </motion.div>

        <div className="divide-y divide-[#CBBBA7] border-t border-b border-[#CBBBA7]">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="py-5 grid md:grid-cols-12 gap-2 md:gap-6 items-start"
            >
              <div className="md:col-span-7 flex items-start gap-3">
                <Award className="w-4 h-4 text-[#7A4626] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-[#21150F] font-semibold text-sm sm:text-base leading-snug">
                    {cert.title}
                  </h3>
                  {cert.description && (
                    <p className="text-[#433227] text-xs sm:text-sm leading-relaxed mt-1">
                      {cert.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="md:col-span-3 pl-7 md:pl-0 text-xs sm:text-sm font-medium text-[#574235]">
                {cert.issuer}
              </div>
              <div className="md:col-span-2 pl-7 md:pl-0 md:text-right font-mono text-xs font-medium text-[#634D3E]">
                {cert.year || "Certified"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
