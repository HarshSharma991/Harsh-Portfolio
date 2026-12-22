"use client";

import {
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
}: ScrollExpandMediaProps) => {
  // ─── Only boolean state triggers re-renders (much less frequent) ───
  const [showContent, setShowContent] = useState(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);

  // ─── Everything else lives in refs — no re-renders on scroll ───
  const scrollProgressRef = useRef(0);
  const isMobileRef = useRef(false);
  const touchStartYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const mediaFullyExpandedRef = useRef(false);

  // ─── DOM refs for direct imperative updates ───
  const mediaBoxRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLHeadingElement>(null);
  const word2Ref = useRef<HTMLHeadingElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLParagraphElement>(null);

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

  // ─── Apply all DOM updates imperatively in one rAF ───
  const applyProgress = (progress: number) => {
    const isMobile = isMobileRef.current;
    const mediaWidth = 300 + progress * (isMobile ? 650 : 1250);
    const mediaHeight = 400 + progress * (isMobile ? 200 : 400);
    const translateX = progress * (isMobile ? 180 : 150);
    const bgOpacity = 1 - progress;

    if (mediaBoxRef.current) {
      mediaBoxRef.current.style.width = `${mediaWidth}px`;
      mediaBoxRef.current.style.height = `${mediaHeight}px`;
    }
    if (bgRef.current) {
      bgRef.current.style.opacity = String(Math.max(0, bgOpacity));
    }
    if (word1Ref.current) {
      word1Ref.current.style.transform = `translateX(-${translateX}vw)`;
    }
    if (word2Ref.current) {
      word2Ref.current.style.transform = `translateX(${translateX}vw)`;
    }
    if (dateRef.current) {
      dateRef.current.style.transform = `translateX(-${translateX}vw)`;
    }
    if (scrollHintRef.current) {
      scrollHintRef.current.style.transform = `translateX(${translateX}vw)`;
    }
  };

  const scheduleUpdate = (newProgress: number) => {
    scrollProgressRef.current = newProgress;
    if (rafRef.current !== null) return; // already scheduled
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      applyProgress(scrollProgressRef.current);

      const p = scrollProgressRef.current;
      if (p >= 1 && !mediaFullyExpandedRef.current) {
        mediaFullyExpandedRef.current = true;
        setMediaFullyExpanded(true);
        setShowContent(true);
      } else if (p < 0.75 && mediaFullyExpandedRef.current) {
        // only update showContent if we were fully expanded and scrolled back
        setShowContent(false);
      }
    });
  };

  // ─── Reset on mediaType change ───
  useEffect(() => {
    scrollProgressRef.current = 0;
    mediaFullyExpandedRef.current = false;
    setShowContent(false);
    setMediaFullyExpanded(false);
    applyProgress(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaType]);

  // ─── Wheel + touch + scroll handlers ───
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (mediaFullyExpandedRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        mediaFullyExpandedRef.current = false;
        setMediaFullyExpanded(false);
        e.preventDefault();
        return;
      }
      if (!mediaFullyExpandedRef.current) {
        e.preventDefault();
        const delta = e.deltaY * 0.0009;
        const next = Math.min(Math.max(scrollProgressRef.current + delta, 0), 1);
        scheduleUpdate(next);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartYRef.current) return;
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - touchY;

      if (mediaFullyExpandedRef.current && deltaY < -20 && window.scrollY <= 5) {
        mediaFullyExpandedRef.current = false;
        setMediaFullyExpanded(false);
        e.preventDefault();
        return;
      }
      if (!mediaFullyExpandedRef.current) {
        e.preventDefault();
        const factor = deltaY < 0 ? 0.008 : 0.005;
        const next = Math.min(Math.max(scrollProgressRef.current + deltaY * factor, 0), 1);
        scheduleUpdate(next);
        touchStartYRef.current = touchY;
      }
    };

    const handleTouchEnd = () => { touchStartYRef.current = 0; };
    const handleScroll = () => { if (!mediaFullyExpandedRef.current) window.scrollTo(0, 0); };

    window.addEventListener("wheel", handleWheel as EventListener, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("touchstart", handleTouchStart as EventListener, { passive: false });
    window.addEventListener("touchmove", handleTouchMove as EventListener, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", handleWheel as EventListener);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart as EventListener);
      window.removeEventListener("touchmove", handleTouchMove as EventListener);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Responsive check (ref, no re-render) ───
  useEffect(() => {
    const check = () => { isMobileRef.current = window.innerWidth < 768; };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="transition-colors duration-700 ease-in-out overflow-x-hidden">
      <section className="relative flex flex-col items-center justify-start min-h-[100dvh]">
        <div className="relative w-full flex flex-col items-center min-h-[100dvh]">

          {/* Background — controlled via ref */}
          <div ref={bgRef} className="absolute inset-0 z-0 h-full" style={{ opacity: 1 }}>
            <Image
              src={bgImageSrc}
              alt="Background"
              width={1920}
              height={1080}
              className="w-screen h-screen object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="container mx-auto flex flex-col items-center justify-start relative z-10">
            <div className="flex flex-col items-center justify-center w-full h-[100dvh] relative">

              {/* Media box — width/height controlled via ref */}
              <div
                ref={mediaBoxRef}
                className="absolute z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl"
                style={{
                  width: "300px",
                  height: "400px",
                  maxWidth: "95vw",
                  maxHeight: "85vh",
                  boxShadow: "0px 0px 50px rgba(0,0,0,0.5)",
                  willChange: "width, height",
                }}
              >
                {mediaType === "video" ? (
                  mediaSrc.includes("youtube.com") ? (
                    <div className="relative w-full h-full pointer-events-none">
                      <iframe
                        width="100%"
                        height="100%"
                        src={
                          mediaSrc.includes("embed")
                            ? mediaSrc + (mediaSrc.includes("?") ? "&" : "?") +
                              "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                            : mediaSrc.replace("watch?v=", "embed/") +
                              "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=" +
                              mediaSrc.split("v=")[1]
                        }
                        className="w-full h-full rounded-xl"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <div className="absolute inset-0 bg-black/30 rounded-xl pointer-events-none" />
                    </div>
                  ) : (
                    <div className="relative w-full h-full pointer-events-none">
                      <video
                        src={mediaSrc}
                        poster={posterSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover rounded-xl"
                        disablePictureInPicture
                      />
                      <div className="absolute inset-0 bg-black/30 rounded-xl pointer-events-none" />
                    </div>
                  )
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={mediaSrc}
                      alt={title || "Media content"}
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-xl" />
                  </div>
                )}

                {/* Date / scroll hint text */}
                <div className="flex flex-col items-center text-center relative z-10 mt-4">
                  {date && (
                    <p
                      ref={dateRef}
                      className="text-2xl text-blue-200"
                      style={{ willChange: "transform" }}
                    >
                      {date}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      ref={scrollHintRef}
                      className="text-blue-200 font-medium text-center"
                      style={{ willChange: "transform" }}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              {/* Title words — spread apart via ref transforms */}
              <div
                className={`flex items-center justify-center text-center gap-4 w-full relative z-10 flex-col ${
                  textBlend ? "mix-blend-difference" : "mix-blend-normal"
                }`}
              >
                <h2
                  ref={word1Ref}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-200"
                  style={{ willChange: "transform" }}
                >
                  {firstWord}
                </h2>
                <h2
                  ref={word2Ref}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-blue-200"
                  style={{ willChange: "transform" }}
                >
                  {restOfTitle}
                </h2>
              </div>
            </div>

            {/* Revealed content */}
            <motion.section
              className="flex flex-col w-full px-8 py-10 md:px-16 lg:py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
