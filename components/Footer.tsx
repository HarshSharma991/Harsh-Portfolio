"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[#CBBBA7] py-8 px-5 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-[#574235]">
        <p>© {new Date().getFullYear()} Harsh Sharma</p>
        <p>Data Analytics · AI/LLM Workflows · Built with Next.js</p>
      </div>
    </footer>
  );
}
