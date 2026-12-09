import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

import { ArrowTopRight } from "@/components/icons";
import { STATUS_BADGE_STYLES } from "@/components/projects/project-card";
import ProjectShowcaseList, {
  type ProjectShowcaseListItem,
} from "@/components/projects/project-showcase-list";
import { classNames } from "@/utility/classNames";

const generateImageData = (proj: ProjectShowcaseListItem[]) => {
  return proj.map((p) => p.image);
};

interface ProjectShowcaseProps {
  projects: ProjectShowcaseListItem[];
}

export default function ProjectShowcase(props: ProjectShowcaseProps) {
  const [currentImage, setCurrentImage] = useState<number>(0);

  const images = useMemo(() => {
    return generateImageData(props.projects);
  }, [props.projects]);

  const activeItem = props.projects[currentImage];

  const handleAnimate = (index: number) => {
    if (index === currentImage) return;
    setCurrentImage(index);
  };

  return (
    <section className="overflow-hidden px-6 py-32 sm:px-14 md:px-20">
      <div className="relative mx-auto max-w-7xl">
        {/* Desktop Image Preview */}
        <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/2 lg:block xl:w-2/5">
          <div className="sticky top-20 flex items-start justify-center pt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                  scale: 0.96,
                  transition: { duration: 0.3 },
                }}
                className="relative w-full max-w-xl px-4"
              >
                <div className="relative aspect-auto w-full">
                  <Image
                    src={images[currentImage].LIGHT}
                    unoptimized
                    width={1917}
                    height={908}
                    loading="lazy"
                    className="block h-auto w-full rounded-2xl border-2 border-zinc-200 object-contain shadow-2xl dark:hidden"
                    alt={`${activeItem.title} preview`}
                  />
                  {images[currentImage].DARK !== undefined && (
                    <Image
                      src={images[currentImage].DARK!}
                      unoptimized
                      width={1917}
                      height={908}
                      loading="lazy"
                      className="hidden h-auto w-full rounded-2xl border-2 border-zinc-800 object-contain shadow-2xl shadow-emerald-500/20 dark:block"
                      alt={`${activeItem.title} preview`}
                    />
                  )}
                </div>
                {activeItem.status && (
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="text-sm font-semibold text-foreground">
                      {activeItem.title}
                    </span>
                    <span
                      className={classNames(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                        STATUS_BADGE_STYLES[activeItem.statusTone ?? "local"],
                      )}
                    >
                      {activeItem.status}
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-accent sm:text-3xl">
          My projects
        </h2>

        {/* Desktop View with Interactive List */}
        <div className="hidden flex-col gap-6 py-14 sm:gap-8 sm:py-20 md:gap-10 lg:flex lg:w-1/2 xl:w-3/5">
          {props.projects.map((proj, index) => (
            <ProjectShowcaseList
              activeProject={currentImage}
              toggleList={handleAnimate}
              data={proj}
              key={index}
            />
          ))}
        </div>

        {/* Mobile View with Images */}
        <div className="flex flex-col gap-10 py-14 sm:gap-12 sm:py-20 md:gap-14 lg:hidden">
          {props.projects.map((proj) => (
            <div key={proj.title} className="flex flex-col gap-4">
              <Link href={proj.href} className="group flex flex-col gap-4">
                {/* Mobile Image */}
                <div className="relative w-full overflow-hidden rounded-2xl border-2 border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="relative w-full">
                    <Image
                      src={proj.image.LIGHT}
                      unoptimized
                      width={1917}
                      height={908}
                      loading="lazy"
                      className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01] dark:hidden"
                      alt={`${proj.title} preview`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    {proj.image.DARK !== undefined && (
                      <Image
                        src={proj.image.DARK}
                        unoptimized
                        width={1917}
                        height={908}
                        loading="lazy"
                        className="hidden h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01] dark:block"
                        alt={`${proj.title} preview`}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    )}
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <span className="text-2xl font-semibold text-accent transition-colors duration-300 sm:text-3xl md:text-4xl">
                      {proj.index + 1}.
                    </span>
                    <span className="text-2xl font-semibold text-accent underline decoration-2 underline-offset-4 transition-colors duration-300 sm:text-3xl md:text-4xl">
                      {proj.title}
                    </span>
                  </div>
                </div>
              </Link>

              <div className="flex flex-wrap items-center gap-2.5">
                {proj.status && (
                  <span
                    className={classNames(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                      STATUS_BADGE_STYLES[proj.statusTone ?? "local"],
                    )}
                  >
                    {proj.status}
                  </span>
                )}
                {proj.liveHref && (
                  <a
                    href={proj.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent underline underline-offset-4"
                  >
                    Visit Live <FiExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="flex max-w-xl flex-wrap gap-2 text-sm font-semibold text-accent-foreground sm:text-base">
                {proj.tags.map((tag, tagIndex) => (
                  <span key={tagIndex}>#{tag}</span>
                ))}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/projects"
          className="group relative flex max-w-max items-center gap-4 text-base font-semibold sm:text-lg md:text-xl"
        >
          <div className="relative max-w-max">
            <span className="text-accent">View all projects</span>
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 origin-left rounded-lg bg-accent transition-[width] duration-300 group-hover:w-full"></span>
          </div>
          <div className="h-8 w-8">
            <ArrowTopRight className="rotate-45 text-accent transition-transform duration-300 group-hover:rotate-0 group-hover:scale-[1.1]" />
          </div>
        </Link>
      </div>
    </section>
  );
}
