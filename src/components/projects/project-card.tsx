import Image from "next/image";

import { motion } from "framer-motion";
import { FiExternalLink, FiLayers } from "react-icons/fi";

import Corosel from "@/components/utility/corosel";
import { GithubIcon } from "@/components/icons";
import { classNames } from "@/utility/classNames";

export type ProjectStatusTone = "live" | "local" | "testing";

export const STATUS_BADGE_STYLES: Record<ProjectStatusTone, string> = {
  live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  local: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  testing:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

export interface ProjectCardProps {
  id?: string;
  name: string;
  favicon?: string;
  status?: string;
  statusTone?: ProjectStatusTone;
  category?: "live" | "desktop" | "testing" | "other";
  tags?: string[];
  imageUrl: string[];
  description: string;
  sourceCodeHref?: string;
  liveWebsiteHref?: string;
}

export default function ProjectCard(props: ProjectCardProps) {
  const tone = props.statusTone ?? "local";

  return (
    <motion.article
      id={props.id}
      initial={{ y: 60 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: "spring",
        duration: 0.4,
      }}
      className="flex w-full scroll-mt-28 flex-col overflow-hidden rounded-lg border border-accent/20 bg-background shadow-md transition-shadow duration-150 hover:shadow-md hover:shadow-accent/20 dark:bg-zinc-800 dark:hover:shadow-lg"
    >
      <Corosel images={props.imageUrl} aspectRatio={2.1} alt={props.name} />
      <div className="flex flex-1 flex-col p-4 text-foreground sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            {props.favicon ? (
              <span className="relative h-5 w-5 shrink-0">
                <Image
                  src={props.favicon}
                  alt={`${props.name} logo`}
                  fill
                  className="rounded-sm object-contain"
                />
              </span>
            ) : (
              <FiLayers
                className="h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
            )}
            <h2 className="text-base font-semibold sm:text-lg">{props.name}</h2>
          </div>
          {props.status && (
            <span
              className={classNames(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                STATUS_BADGE_STYLES[tone],
              )}
            >
              {props.status}
            </span>
          )}
        </div>

        <p className="mt-3 flex-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
          {props.description}
        </p>

        {props.tags && props.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {props.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground/80"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-4 border-t border-border/60 pt-3">
          {props.sourceCodeHref && (
            <a
              href={props.sourceCodeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium underline underline-offset-2 hover:text-accent md:text-sm"
            >
              <GithubIcon className="h-4 w-4" /> Source code
            </a>
          )}
          {props.liveWebsiteHref ? (
            <a
              href={props.liveWebsiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90 md:text-sm"
            >
              <FiExternalLink className="h-4 w-4" /> Live Website
            </a>
          ) : (
            !props.sourceCodeHref && (
              <span className="text-xs font-medium text-muted-foreground">
                {props.status ?? "Private / Local Deployment"}
              </span>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}
