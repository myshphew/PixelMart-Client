import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/format";

export type LegalSection = {
  /** Used in links, so keep it the same once published. */
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  description: string;
  /** ISO date. */
  updatedAt: string;
  sections: LegalSection[];
};

const focusClass =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const textClass =
  "space-y-3 leading-relaxed text-pretty text-muted [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5";

/** A long text page with a list of its sections. */
export function LegalPage({
  title,
  description,
  updatedAt,
  sections,
}: LegalPageProps) {
  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        as="h1"
        id="legal-heading"
        title={title}
        description={description}
      />
      <p className="mt-3 text-sm text-muted">
        Last updated{" "}
        <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
      </p>

      <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28">
          <ul className="space-y-2.5 rounded-xl border border-border bg-surface p-5">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`text-muted transition-colors hover:text-foreground ${focusClass}`}
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-prose space-y-10">
          {sections.map(({ id, title, content }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="scroll-mt-28"
            >
              <h2
                id={`${id}-heading`}
                className="mb-3 text-2xl font-bold tracking-heading"
              >
                {title}
              </h2>
              <div className={textClass}>{content}</div>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
