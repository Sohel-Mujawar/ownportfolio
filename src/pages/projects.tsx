import { useMemo, useState } from "react";
import { NextSeo } from "next-seo";

import ProjectCard from "@/components/projects/project-card";
import { PROJECTS_CARD } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { classNames } from "@/utility/classNames";

type FilterValue = "all" | "live" | "desktop" | "testing";

const FILTER_OPTIONS: { label: string; value: FilterValue }[] = [
  { label: "All Projects", value: "all" },
  { label: "Live", value: "live" },
  { label: "Desktop / Local", value: "desktop" },
  { label: "In Testing", value: "testing" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS_CARD;
    return PROJECTS_CARD.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <NextSeo
        title="Projects by Sohel Mujawar - Web Developer Portfolio"
        description="Explore a collection of projects by Sohel Mujawar, a seasoned Web Developer. From startup platforms and healthcare portals to custom desktop software, discover the depth and diversity of my work."
        canonical={`${siteMetadata.siteUrl}/projects`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/projects`,
          title: "Discover Projects by Sohel Mujawar - Web Developer",
          description:
            "Explore a showcase of projects crafted by Sohel Mujawar, a Web Developer. Witness the fusion of creativity and technology in web and software development.",
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              alt: "Sohel Mujawar - Portfolio Image",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "Projects, Sohel Mujawar Portfolio, Web Developer, React Developer, Next.js, Startup Projects, Healthcare Software, Dental Software",
          },
        ]}
      />
      <section className="mx-auto mb-40 mt-6 w-full gap-20 px-6 sm:mt-12 sm:px-14 md:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-semibold text-foreground md:text-4xl">
            All Projects
          </h1>
          <div className="my-2">
            <span className="text-sm text-muted-foreground">
              Startup products, live client platforms, custom local server
              software, and active builds
            </span>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by status"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={activeFilter === option.value}
                onClick={() => setActiveFilter(option.value)}
                className={classNames(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  activeFilter === option.value
                    ? "border-accent bg-accent text-background"
                    : "border-border bg-background text-foreground hover:border-accent/50",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-2">
            {filteredProjects.map((card) => (
              <ProjectCard key={card.id ?? card.name} {...card} />
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-5xl text-center text-foreground md:mt-28">
            <span className="text-xl font-bold md:text-2xl">
              I am currently building new projects and scaling full-stack
              applications across web and desktop platforms.
            </span>
            <p className="mt-10 text-base md:text-xl">
              Visit my github to see some of the latest projects{" "}
              <a
                href={`${siteMetadata.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline underline-offset-2 hover:text-accent/70"
              >
                Github
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
