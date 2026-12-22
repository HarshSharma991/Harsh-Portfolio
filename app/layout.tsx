import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harsh Sharma | Data Analyst · Data Science & Engineering",
  description:
    "Portfolio of Harsh Sharma — B.Tech CSE graduate (8.06 CGPA) and Technical Intern – Data Analytics at NeGD/MeitY. Specializing in Python, SQL, Power BI, Amazon Redshift, AWS EC2, Machine Learning (~87% validated accuracy), and LLM workflows.",
  keywords: [
    "Harsh Sharma",
    "Data Analyst",
    "Data Scientist",
    "Data Engineer",
    "Power BI",
    "DAX",
    "Python",
    "SQL",
    "Amazon Redshift",
    "AWS EC2",
    "LangChain",
    "LangGraph",
    "Machine Learning",
    "MeitY",
  ],
  authors: [{ name: "Harsh Sharma", url: "https://github.com/harshsharma991" }],
  creator: "Harsh Sharma",
  openGraph: {
    title: "Harsh Sharma | Data Analyst & AI Builder",
    description:
      "Technical Intern – Data Analytics at NeGD/MeitY · B.Tech CSE Graduate · Python · SQL · Power BI · AI/LLMs",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Sharma | Data Analyst & AI Builder",
    description:
      "Technical Intern – Data Analytics at NeGD/MeitY · B.Tech CSE Graduate · Python · SQL · Power BI · AI/LLMs",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
