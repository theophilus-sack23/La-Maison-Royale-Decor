import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportClientError } from "../lib/error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE_URL } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-foreground">404</h1>
        <h2 className="mt-4 text-2xl text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="eyebrow inline-block bg-primary px-6 py-3 text-primary-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="eyebrow bg-primary px-6 py-3 text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="eyebrow border px-6 py-3">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const names = [
  "La Maison Royale Décor",
  "La Maison Royale",
  "La Maison Royal Decor",
  "Maison Royale Decor",
  "lamaisonroyal",
];

/** What Google reads about the business: who it is, what it does, where, and every spelling of its name. */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: names[0],
    alternateName: names.slice(1),
    url: SITE_URL + "/",
  },
  {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": SITE_URL + "/#business",
    name: names[0],
    alternateName: names.slice(1),
    description:
      "Interior design and custom furniture company in Accra, Ghana: TV consoles and media walls, modern kitchens, wardrobes and walk-in closets, wine displays and complete home furnishing.",
    url: SITE_URL + "/",
    logo: SITE_URL + "/logo.png",
    image: SITE_URL + "/og-image.jpg",
    telephone: "+233249774083",
    email: "maisonroyaledecor@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "11 Golden Street",
      addressLocality: "Accra",
      addressCountry: "GH",
    },
    areaServed: { "@type": "Country", name: "Ghana" },
    sameAs: ["https://www.instagram.com/lamaisonroyaledecor"],
  },
];

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "La Maison Royale Décor | Interior Design & Furniture in Accra" },
      {
        name: "description",
        content:
          "Luxury interior design, custom furniture and complete home furnishing in Accra, Ghana.",
      },
      { property: "og:site_name", content: "La Maison Royale Décor" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_URL + "/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: SITE_URL + "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;500;600&display=swap",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
