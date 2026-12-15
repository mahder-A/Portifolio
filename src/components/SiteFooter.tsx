import { SITE } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {SITE.person.name}</span>
        <span>Case studies are anonymized; diagrams are recreated illustrations.</span>
      </div>
    </footer>
  );
}
