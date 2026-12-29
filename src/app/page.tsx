import { CornerUpRight } from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { DinoGame } from "@/components/dino-game";
import { FloatingDock } from "@/components/floating-dock";
import { FogProvider } from "@/components/fog-context";
import { Hero } from "@/components/hero";
import { SkillsSection } from "@/components/skills-section";
import { WorkSection } from "@/components/work-section";
import { FieldNotes } from "@/components/field-notes";
import { FooterWordmark } from "@/components/footer-wordmark";
import { featuredProjects, siteConfig } from "@/data/portfolio";
import { jsonLd, origin, pageMetadata, person } from "@/lib/seo";

const description = `${person.name} is an AI Solutions Engineer in ${siteConfig.location}. Explore Flint, Clause and HALO, plus articles on AI and software development.`;
export const metadata = pageMetadata(
  `${person.name} - ${person.jobTitle} & Software Engineer`,
  description, "/", "/images/portrait.jpg",
);

const profile = {
  "@type": "ProfilePage",
  url: person.url,
  description,
  mainEntity: person,
  hasPart: featuredProjects.map(project => ({
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: origin + "/#" + project.id,
    author: { "@id": person["@id"] },
    codeRepository: project.sourceUrl || undefined,
    image: project.imageSrc && origin + project.imageSrc,
  })),
};

export default function HomePage() {
  return (
    <FogProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profile)} />
      <main id="main">
        <Hero />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <FieldNotes />
      </main>
      <footer id="site-footer" aria-label="Site footer" className="ticket-spike-footer -mb-px min-h-[26rem] bg-black text-white sm:min-h-0 sm:h-[36rem]">
          <div id="contact" tabIndex={-1} className="relative z-10 mx-auto flex h-full max-w-[100rem] flex-col overflow-clip px-[var(--gutter)] pt-10 pb-0 sm:pt-20 sm:pb-0">
          <DinoGame placement="footer" />
          <div className="mt-auto pt-4 sm:pt-8">
            <div className="mb-1.5 flex items-center justify-between gap-3 sm:mb-3 sm:gap-4">
              <p className="min-w-0 whitespace-nowrap text-[clamp(1.18rem,5.2vw,1.65rem)] leading-[1.05] sm:whitespace-normal sm:text-[clamp(2rem,5vw,4.5rem)] sm:leading-[0.95]">your friendly chaos creator</p>
              <a href="https://linktr.ee/tarunships" target="_blank" rel="noopener noreferrer" aria-label="Explore Tarun’s links on Linktree" className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 sm:size-16">
                <CornerUpRight aria-hidden="true" className="size-5 sm:size-8" />
              </a>
            </div>
            <FooterWordmark text="Tarunnnnn" />
          </div>
        </div>
      </footer>
      <FloatingDock />
    </FogProvider>
  );
}

