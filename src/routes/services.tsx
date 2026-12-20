import { createFileRoute, Link } from "@tanstack/react-router";
import { images, projects, services, type Film, pageUrl } from "@/lib/site";
import { PageHero, Reveal } from "@/components/site/Reveal";
import { FilmCard } from "@/components/site/Film";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      pageUrl("/services").meta,
      { title: "Our Services | Custom TV Consoles, Kitchens & Wardrobes in Accra" },
      {
        name: "description",
        content:
          "Interior design, custom TV consoles, modern kitchens, walk-in closets, living room furniture and complete home furnishing in Accra.",
      },
      { property: "og:title", content: "Services — La Maison Royale Décor" },
      {
        property: "og:description",
        content:
          "Designed around your lifestyle: interior design and furniture solutions in Ghana.",
      },
    ],
    links: [pageUrl("/services").link],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Designed around your lifestyle."
        text="From one statement piece to a complete transformation."
        img={images.tv}
      />
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-28 border-b py-20">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className={
                    s.realPhoto
                      ? "mx-auto aspect-[3/4] w-full max-w-md object-cover"
                      : "aspect-[4/3] w-full object-cover"
                  }
                />
              </Reveal>
              <Reveal delay={120}>
                <p className="eyebrow text-gold">0{i + 1}</p>
                <h2 className="mt-4 text-4xl md:text-5xl">{s.title}</h2>
                <p className="mt-6 leading-relaxed text-muted-foreground">{s.text}</p>
                <Link
                  to="/contact"
                  className="eyebrow mt-8 inline-block border-b border-foreground pb-1 hover:text-primary"
                >
                  Request a custom quote
                </Link>
              </Reveal>
            </div>
            {s.films?.length ? (
              <Reveal className="mt-20">
                <div
                  className={cn(
                    "grid gap-6",
                    s.films.length >= 3 ? "md:grid-cols-4" : "md:grid-cols-4 md:items-start",
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-col",
                      s.films.length >= 3
                        ? "md:col-span-4 md:flex-row md:items-end md:justify-between md:gap-4"
                        : s.films.length === 2
                          ? "md:col-span-2"
                          : "md:col-span-3",
                    )}
                  >
                    <div>
                      <p className="eyebrow text-gold">See it in motion</p>
                      <h3 className="mt-3 text-3xl md:text-4xl">
                        {s.films.length > 1
                          ? "Films from recent installations"
                          : "A film from a recent project"}
                      </h3>
                    </div>
                    {s.films.length < 3 && <FilmProjects films={s.films} />}
                    <Link
                      to="/gallery"
                      className="eyebrow mt-6 self-start border-b border-foreground pb-1 hover:text-primary md:mt-8"
                    >
                      View all projects
                    </Link>
                  </div>
                  <div
                    className={cn(
                      "-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0",
                      s.films.length >= 3
                        ? "md:col-span-4"
                        : s.films.length === 2
                          ? "md:col-span-2"
                          : "md:col-span-1",
                      s.films.length === 2
                        ? "md:grid-cols-2"
                        : s.films.length >= 4
                          ? "md:grid-cols-4"
                          : s.films.length === 3
                            ? "md:grid-cols-3"
                            : "md:grid-cols-1",
                    )}
                  >
                    {s.films.map((f) => (
                      <FilmCard
                        key={f.src}
                        film={f}
                        className="w-[68vw] max-w-xs shrink-0 snap-start md:w-auto md:max-w-none"
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </section>
        ))}
      </div>
    </>
  );
}

/** Beside one or two films: the projects they come from, so the row reads as a story, not a lone video. */
function FilmProjects({ films }: { films: Film[] }) {
  const list = films
    .map((f) => projects.find((p) => p.films?.some((pf) => pf.src === f.src)))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  if (!list.length) return null;
  const [p] = list;
  if (list.length === 1 && p) {
    return (
      <div className="mt-8 max-w-xl">
        <p className="font-serif text-2xl">{p.title}</p>
        {p.tagline && (
          <p className="mt-1 font-serif text-lg italic text-muted-foreground">{p.tagline}</p>
        )}
        <p className="mt-4 leading-relaxed text-foreground/80">{p.text}</p>
        <ul className="mt-6 space-y-2 font-serif text-xl">
          {p.highlights.map((h) => (
            <li key={h}>— {h}</li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <ul className="mt-8 max-w-md space-y-6">
      {list.map((p) => (
        <li key={p.id}>
          <p className="font-serif text-2xl">{p.title}</p>
          <p className="mt-1 leading-relaxed text-foreground/80">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
