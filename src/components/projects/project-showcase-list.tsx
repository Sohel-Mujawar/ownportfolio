import Link from "next/link";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

import {
  STATUS_BADGE_STYLES,
  type ProjectStatusTone,
} from "@/components/projects/project-card";
import { classNames } from "@/utility/classNames";

export type ProjectShowcaseListItem = {
  index: number;
  title: string;
  href: string;
  liveHref?: string;
  status?: string;
  statusTone?: ProjectStatusTone;
  tags: string[];
  image: {
    LIGHT: string;
    DARK?: string;
  };
};

export interface ProjectShowcaseListProps {
  data: ProjectShowcaseListItem;
  activeProject: number;
  toggleList: (index: number) => void; //eslint-disable-line no-unused-vars
}

export default function ProjectShowcaseList(props: ProjectShowcaseListProps) {
  const tone = props.data.statusTone ?? "local";

  return (
    <motion.div
      className={classNames("group flex gap-4 ")}
      onHoverStart={() => props.toggleList(props.data.index)}
      onFocus={() => props.toggleList(props.data.index)}
    >
      <span
        className={classNames(
          "hidden text-4xl font-semibold transition-colors duration-300 lg:block xl:text-5xl",
          props.activeProject === props.data.index
            ? "text-accent"
            : "text-accent/70",
        )}
      >
        {props.data.index + 1}.
      </span>
      <span className="text-3xl font-semibold text-accent transition-colors duration-300 sm:text-4xl md:text-5xl lg:hidden">
        {props.data.index + 1}.
      </span>
      <div className="flex flex-col gap-2">
        <Link href={props.data.href} className="relative max-w-max">
          <span
            className={classNames(
              "hidden text-4xl font-semibold transition-colors duration-300 lg:block xl:text-5xl",
              props.activeProject === props.data.index
                ? "text-accent"
                : "text-accent/70",
            )}
          >
            {props.data.title}
          </span>
          <span className="hover:-underline-offset-1 text-3xl font-semibold text-accent transition-colors duration-300 hover:underline sm:text-4xl md:text-5xl lg:hidden">
            {props.data.title}
          </span>
          <span
            className={classNames(
              "absolute -bottom-1 left-0 hidden h-1 origin-left rounded-lg bg-accent transition-[width] duration-300 group-hover:w-full lg:block",
              props.activeProject === props.data.index ? "w-full" : "w-0",
            )}
          ></span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {props.data.status && (
            <span
              className={classNames(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                STATUS_BADGE_STYLES[tone],
              )}
            >
              {props.data.status}
            </span>
          )}
          {props.data.liveHref && (
            <a
              href={props.data.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Visit Live <FiExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="max-w-xl text-base font-semibold text-muted-foreground sm:text-lg">
          {props.data.tags.map((tag) => `#${tag} `)}
        </p>
      </div>
    </motion.div>
  );
}
