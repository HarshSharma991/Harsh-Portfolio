"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

const contacts = [
  {
    icon: <Mail className="w-4 h-4" />,
    label: "Email",
    value: "sharmaharsh9810@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=sharmaharsh9810@gmail.com",
  },
  {
    icon: <Phone className="w-4 h-4" />,
    label: "Phone",
    value: "+91-9870537487",
    href: "tel:+919870537487",
  },
  {
    icon: <LinkedInIcon className="w-4 h-4" />,
    label: "LinkedIn",
    value: "linkedin.com/in/harshsharma991",
    href: "https://linkedin.com/in/harshsharma991",
  },
  {
    icon: <GitHubIcon className="w-4 h-4" />,
    label: "GitHub",
    value: "github.com/harshsharma991",
    href: "https://github.com/harshsharma991",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 px-5 sm:px-6 lg:px-8 border-t border-[#CBBBA7] bg-[#EBE1D3]/45"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="font-mono text-xs font-semibold tracking-wider text-[#7A4626] uppercase">
              06 / Contact
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#21150F] leading-tight">
              Let&apos;s work together.
            </h2>
            <p className="text-[#433227] text-base leading-relaxed max-w-md">
              B.Tech Computer Science graduate (8.06 CGPA), open to{" "}
              <span className="text-[#21150F] font-semibold">
                Data Analyst, Data Scientist, and Data Engineer
              </span>{" "}
              roles. My inbox is always open.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sharmaharsh9810@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#21150F] hover:bg-[#3F291D] text-[#FBF8F3] text-sm font-semibold transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#574235]">
                <MapPin className="w-3.5 h-3.5 text-[#7A4626]" />
                India · Remote &amp; On-Site
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 divide-y divide-[#CBBBA7] border-t border-b border-[#CBBBA7]"
          >
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group py-4 flex items-center justify-between gap-4 hover:bg-[#F6F1E9]/80 px-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FDFAF6] border border-[#CBBBA7] flex items-center justify-center text-[#7A4626] flex-shrink-0">
                    {c.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#634D3E]">
                      {c.label}
                    </div>
                    <div className="text-sm font-semibold text-[#21150F] truncate">
                      {c.value}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#634D3E] group-hover:text-[#21150F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
