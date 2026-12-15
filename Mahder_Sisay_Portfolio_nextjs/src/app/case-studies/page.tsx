import type { Metadata } from "next";
import { SITE } from "@/content/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Contact from "@/components/Contact";
import CaseStudies from "@/components/CaseStudies";

export const metadata: Metadata = {
  title: `Case studies — ${SITE.person.name}`,
  description: `Case studies by ${SITE.person.name}: business systems built and technology projects managed, with animated workflows and live demos.`,
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <CaseStudies />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
