import Link from "next/link";
import { Page } from "@/components/Page";
// Symbols are switched off for now.
// import { ProjectDrawing } from "@/components/ProjectMotif";
import { projects, projectsPage } from "@/content/site";
import { buildMetadata } from "@/lib/metadata";
import styles from "./projects.module.css";

export const metadata = buildMetadata(projectsPage.title, projectsPage.description, "/projects/");

// One row per project: its demo clip, or an empty slot when it has no clip.
// Each row's title carries the view-transition name of
// that project page's title, so it grows into the page when opened.
export default function ProjectsPage() {
  return (
    <Page title={projectsPage.title} transitionName="title-projects">
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.slug} className={styles.item}>
            <Link href={`/${project.slug}/`} className={styles.card}>
              {project.demo ? (
                <div className={styles.clip} aria-hidden="true">
                  {project.demo.src.endsWith(".gif") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.demo.src} width={project.demo.width} height={project.demo.height} alt="" loading="lazy" />
                  ) : (
                    <video src={project.demo.src} width={project.demo.width} height={project.demo.height} autoPlay muted loop playsInline preload="metadata" />
                  )}
                </div>
              ) : (
                <div className={styles.drawing} aria-hidden="true">
                  {/* <ProjectDrawing slug={project.slug} /> */}
                </div>
              )}
              <div>
                <h2 className={styles.title} style={{ viewTransitionName: `title-${project.slug}` }}>
                  {project.title}
                </h2>
                <p className={styles.summary}>{project.summary}</p>
                <span className={styles.hint}>View project →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
