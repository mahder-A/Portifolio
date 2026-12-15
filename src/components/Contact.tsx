import { SITE } from "@/content/site";
import { BASE } from "@/lib/util";

/** "+251968756646" → "+251 968 756 646" */
const pretty = (n: string) => n.replace(/^\+(\d{3})(\d{3})(\d{3})(\d+)$/, "+$1 $2 $3 $4");
const digits = (n: string) => n.replace(/\D/g, "");

export default function Contact() {
  const P = SITE.person;
  const links = [
    { label: "Email", value: P.email, href: `mailto:${P.email}` },
    { label: "Phone", value: pretty(P.phone), href: `tel:+${digits(P.phone)}` },
    { label: "WhatsApp", value: pretty(P.whatsapp), href: `https://wa.me/${digits(P.whatsapp)}`, external: true },
    { label: "LinkedIn", value: P.linkedinLabel, href: P.linkedin, external: true },
  ];
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Got a project that needs managing, or a process that needs fixing?</h2>
            <p>Tell me what&apos;s slowing your team down. I usually reply within a day or two.</p>
          </div>
          <figure className="m-0 flex items-center gap-5 md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BASE + P.photo} alt={`Portrait of ${P.name}`} width={720} height={720} loading="lazy"
              className="aspect-square h-auto w-28 shrink-0 rounded-full object-cover md:w-full" />
            <figcaption className="md:mt-5">
              <span className="block font-serif text-2xl leading-tight text-paper">{P.name}</span>
              <span className="mt-1 block font-mono text-xs uppercase tracking-wider opacity-60">{P.role.split(" · ")[0]}</span>
            </figcaption>
          </figure>
        </div>
        <div className="contact-links two-up">
          {links.map((l) => (
            <a key={l.label} href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
              <span><span className="lbl">{l.label}</span>{l.value}</span><span className="go" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
