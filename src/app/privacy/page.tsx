import type { Metadata } from "next";
import Link from "next/link";
import {
  operator,
  privacyContact,
  privacyEffectiveDate,
  privacyIntro,
  privacySections,
  type PolicySection,
} from "@/content/privacy";
import { project } from "@/content/project";
import { Header } from "@/components/layout/Header";
import type { NavLink } from "@/components/layout/navigation";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { buttonClasses } from "@/components/ui/Button";
import { Eyebrow, Lead } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${project.name}, ${project.locality}` },
  description: `How ${operator.name} collects, uses and protects your information on the ${project.name} website.`,
  alternates: { canonical: "/privacy" },
};

const footerLinks: NavLink[] = [
  { label: "Overview", href: "/#overview" },
  { label: "Residences", href: "/#residences" },
  { label: "Floor plans", href: "/#floor-plans" },
  { label: "Location", href: "/#location" },
  { label: "Pricing", href: "/#pricing" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function PrivacyPage() {
  return (
    <>
      <Header variant="solid" links={[]} enquiry="/#enquire" ctaLabel="Enquire" />

      <main id="main" className="tone-canvas">
        <div className="container-content pt-40 pb-16 lg:pt-48 lg:pb-24">
          <Eyebrow rule>{project.name}</Eyebrow>
          <h1 className="mt-6 font-serif text-heading font-light">
            Privacy <em>Policy</em>
          </h1>
          <p className="mt-6 text-caption text-muted">Effective date: {privacyEffectiveDate}</p>
          <div className="mt-10 max-w-[44rem] space-y-5">
            {privacyIntro.map((p, i) =>
              i === 0 ? (
                <Lead key={i}>{p}</Lead>
              ) : (
                <p key={i} className="text-body text-muted">
                  {p}
                </p>
              ),
            )}
          </div>
        </div>

        <div className="container-content grid-12 gap-y-12 border-t border-rule pt-14 pb-(--section-y) lg:pt-20">
          {/* Contents — sticky beside the text on desktop */}
          <nav aria-label="Contents" className="col-span-full lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="font-medium uppercase text-eyebrow text-muted">Contents</p>
              <ol className="mt-5 space-y-2.5 text-small">
                {[...privacySections, { id: "contact", title: privacyContact.title }].map((s, i) => (
                  <li key={s.id} className="flex gap-3">
                    <span className="w-5 shrink-0 text-muted tabular-nums">{pad(i + 1)}</span>
                    <a href={`#${s.id}`} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="col-span-full lg:col-span-8 lg:col-start-5">
            {privacySections.map((section, i) => (
              <Section key={section.id} section={section} index={i + 1} />
            ))}

            <section
              id="contact"
              aria-labelledby="contact-title"
              className="tone-panel mt-4 scroll-mt-[calc(var(--header-h)+2rem)] p-6 sm:p-10"
            >
              <p className="font-medium uppercase text-eyebrow text-muted tabular-nums">
                {pad(privacySections.length + 1)}
              </p>
              <h2 id="contact-title" className="mt-3 font-serif text-subheading font-light">
                {privacyContact.title}
              </h2>
              <p className="mt-4 text-body text-muted">{privacyContact.intro}</p>
              <dl className="mt-8 border-t border-rule">
                {privacyContact.lines.map((line) => (
                  <div
                    key={line.label}
                    className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <dt className="font-medium uppercase text-eyebrow text-muted sm:pt-1">{line.label}</dt>
                    <dd className="text-body">
                      {line.href ? (
                        <a href={line.href} className="underline-offset-4 hover:underline">
                          {line.value}
                        </a>
                      ) : (
                        line.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <Link href="/" className={buttonClasses({ variant: "secondary", className: "mt-14" })}>
              Back to {project.name}
            </Link>
          </div>
        </div>
      </main>

      <LandingFooter links={footerLinks} />
    </>
  );
}

function Section({ section, index }: { section: PolicySection; index: number }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-[calc(var(--header-h)+2rem)] border-b border-rule pb-12 not-first:pt-12"
    >
      <p className="font-medium uppercase text-eyebrow text-muted tabular-nums">{pad(index)}</p>
      <h2 id={`${section.id}-title`} className="mt-3 font-serif text-subheading font-light">
        {section.title}
      </h2>
      <div className="mt-6 max-w-[44rem] space-y-4 text-body text-muted">
        {section.body.map((block, i) =>
          typeof block === "string" ? (
            <p key={i}>{block}</p>
          ) : (
            <ul key={i} className="space-y-2 pl-1">
              {block.list.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />
                  <span className="text-fg/85">{item}</span>
                </li>
              ))}
            </ul>
          ),
        )}
      </div>
    </section>
  );
}
