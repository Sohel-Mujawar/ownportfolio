import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import FadeUp from "@/animation/fade-up";
import DuotoneImage from "./duotone-image";
import heroProfileImg from "@/public/images/profile.png";

export default function LandingHero() {
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  let progress = 0;
  const { current: elContainer } = ref;

  if (elContainer) {
    progress = Math.min(1, scrollY / elContainer.clientHeight);
  }

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      animate={{
        transform: `translateY(${progress * 20}vh)`,
      }}
      transition={{ type: "spring", stiffness: 100 }}
      ref={ref}
      className="pointer-events-none flex max-h-[1000px] min-h-[calc(100vh-200px)] items-center px-6 sm:px-14 md:h-[calc(100vh-200px)] md:min-h-max md:px-20"
    >
      <div className="w-full">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left Section - Text Content */}
            <div className="order-2 lg:order-1">
              <AnimatePresence>
                <FadeUp key="title-main" duration={0.6}>
                  <h1 className="bg-accent bg-clip-text py-2 text-5xl font-bold text-transparent sm:text-6xl md:text-7xl xl:text-8xl">
                    Sohel Mujawar
                  </h1>
                  <span className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 md:text-3xl">
                    Web Developer
                  </span>
                </FadeUp>
                <FadeUp key="description" duration={0.6} delay={0.2}>
                  <div className="mt-8 max-w-3xl text-base font-semibold text-zinc-900 dark:text-zinc-200 sm:text-base md:text-xl">
                    I am a Web Developer specializing in building
                    high-performance, user-focused web applications. Skilled in{" "}
                    <span className="font-semibold text-accent">ReactJS</span>,{" "}
                    <span className="font-semibold text-accent">NextJS</span>,{" "}
                    <span className="font-semibold text-accent">SolidJS</span>,
                    and an expert in{" "}
                    <span className="font-semibold text-accent">
                      JavaScript
                    </span>
                    , <span className="font-semibold text-accent">HTML</span>{" "}
                    and <span className="font-semibold text-accent">CSS</span>
                  </div>
                </FadeUp>
              </AnimatePresence>
            </div>

            {/* Right Section - Image */}
            <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
              <FadeUp key="hero-image" duration={0.6} delay={0.4}>
                <div className="relative">
                  <div className="absolute inset-0 scale-110 transform rounded-full bg-gradient-to-r from-accent/10 to-accent/20 blur-3xl"></div>
                  <AnimatePresence>
                    <FadeUp key="hero-image" duration={0.6}>
                      <DuotoneImage
                        src={heroProfileImg}
                        width={100}
                        height={100}
                        className="h-auto w-full rounded-full px-0 xl:px-16"
                        alt="hero image"
                        lightColor=""
                        darkColor=""
                        unoptimized
                      />
                    </FadeUp>
                  </AnimatePresence>
                  {/* Optional decorative elements */}
                  <div className="absolute -right-4 -top-4 h-8 w-8 animate-pulse rounded-full bg-accent"></div>
                  <div className="absolute -bottom-4 -left-4 h-6 w-6 animate-pulse rounded-full bg-accent/60 delay-1000"></div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
