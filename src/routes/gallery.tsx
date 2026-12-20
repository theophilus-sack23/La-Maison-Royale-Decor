import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, images, projects, type Project, pageUrl } from "@/lib/site";
import { PageHero } from "@/components/site/Reveal";
import { ProjectViewer } from "@/components/site/ProjectViewer";
import { FilmPreview } from "@/components/site/Film";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      pageUrl("/gallery").meta,
      { title: "Projects & Gallery | La Maison Royale Décor" },
      {
        name: "description",
        content:
          "Explore living rooms, TV consoles, kitchens, walk-in closets and complete interior transformations in Accra, Ghana.",
      },
      { property: "og:title", content: "Projects — La Maison Royale Décor" },
      {
        property: "og:description",
        content: "A portfolio of interior design and furniture work from Accra.",
      },
    ],
    links: [pageUrl("/gallery").link],
  }),
  component: Gallery,
});

function Gallery() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All Projects");
  const [active, setActive] = useState<Project | null>(null);
  const list = cat === "All Projects" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <PageHero
        eyebrow="Projects / Gallery"
        title="Spaces that tell a story."
        img={images.flutedIvory}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2"
          role="tablist"
          aria-label="Filter projects"
        >
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "eyebrow shrink-0 border px-5 py-3 text-[0.62rem] transition-colors",
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:border-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const lead = p.films?.[0];
            return (
              <article
                key={p.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              >
                {lead ? (
                  <FilmPreview
                    film={lead}
                    label={`Open ${p.title}, ${p.category}`}
                    onOpen={() => setActive(p)}
                    cover={p.img}
                    className="aspect-[4/5]"
                  >
                    <MediaCount project={p} />
                  </FilmPreview>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    aria-label={`Open ${p.title}, ${p.category}`}
                    className="group relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <img
                      src={p.img}
                      alt={`${p.title}, ${p.category}`}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    <MediaCount project={p} />
                  </button>
                )}
                <p className="eyebrow mt-4 text-gold">{p.category}</p>
                <h2 className="mt-1 font-serif text-2xl">
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActive(p)}
                    className="text-left transition-colors hover:text-primary"
                  >
                    {p.title}
                  </button>
                </h2>
                {p.tagline && (
                  <p className="mt-1 text-sm italic text-muted-foreground">{p.tagline}</p>
                )}
              </article>
            );
          })}
          {list.length === 0 && (
            <p className="text-muted-foreground">Projects in this category are coming soon.</p>
          )}
        </div>
      </section>
      {active && (
        <ProjectViewer project={active} onClose={() => setActive(null)} onSelect={setActive} />
      )}
    </>
  );
}

/** "2 films · 4 photos" — one label, top-left, so it never collides with the film length (top-right). */
function MediaCount({ project }: { project: Project }) {
  const f = project.films?.length ?? 0;
  const ph = project.gallery?.length ?? 0;
  const parts = [f && `${f} film${f > 1 ? "s" : ""}`, ph > 1 && `${ph} photos`].filter(Boolean);
  if (!parts.length || (f === 1 && ph <= 1)) return null;
  return (
    <span className="absolute left-3 top-3 bg-ink/60 px-2 py-1 text-[0.7rem] font-medium text-ivory backdrop-blur-sm">
      {parts.join(" · ")}
    </span>
  );
}
