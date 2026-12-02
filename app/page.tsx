import type { Metadata } from "next";
import Header from "@/components/Header";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/data/projects";
import { SITE_URL, PERSON_ID, JsonLd } from "@/lib/seo";
import { projectHref } from "@/lib/slug";
import HomeIntro from "@/components/HomeIntro";
import SiteFooter from "@/components/services/SiteFooter";
import { getAllWork } from "@/lib/work";
import { getNextDrop } from "@/lib/cms/projects";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

// Picks up projects and drops from /admin (saving there also refreshes it straight away)
export const revalidate = 60;

const paddingTop = 100;
export default async function Home() {
  // Some projects (hideOnHome) live on /work and service pages only
  const work = (await getAllWork()).filter((p) => !(p as { hideOnHome?: boolean }).hideOnHome);
  const intro = projects.filter((p) => p.useH1);
  let drop = null;
  try {
    const next = await getNextDrop();
    // Its number is the project count once it lands
    if (next?.releaseAt) drop = { number: work.length + 1, releaseAt: next.releaseAt };
  } catch {}
  return (
    <>
      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#home`,
          url: SITE_URL,
          name: "Travis Weerts, freelance web designer and app developer in Perth WA",
          mainEntity: { "@id": PERSON_ID },
          hasPart: {
            "@type": "ItemList",
            name: "Selected work",
            itemListElement: work.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}${projectHref(p)}`,
              name: p.label,
            })),
          },
        }}
      />
      <div className="min-h-screen flex flex-col bg-t-black font-object-regular">
        <Header title="Travis Weerts Design" />
        <main className="flex-grow">
          <ProjectGallery projects={[...intro, ...work]} drop={drop} paddingTop={paddingTop} />
          <HomeIntro />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
