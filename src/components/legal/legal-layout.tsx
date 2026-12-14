import type { LegalPage } from "@/content/legal";
import { LinkifyEmail } from "./linkify-email";
import { Toc } from "./toc";

/** Shared legal layout (Figma "Legal page / layout – Desktop", 10307:7974). */
export function LegalLayout({ page }: { page: LegalPage }) {
  return (
    <main className="wrap pt-8 pb-[90px] lg:pt-20 lg:pb-[120px]">
      <h1 className="text-h2 font-medium lg:-ml-0.5 lg:text-h2-lg">
        {page.title}
      </h1>
      <p className="mt-3 max-w-[720px] text-lead text-graphite lg:mt-4 lg:text-lead-lg">
        {page.lead}
      </p>
      <p className="mt-3 text-body text-graphite">{page.updated}</p>
      <div className="mt-8 lg:mt-12 lg:grid lg:grid-cols-[240px_640px] lg:gap-20 lg:border-t lg:border-rule lg:pt-12">
        <div className="lg:-mt-0">
          <Toc items={page.sections} />
        </div>
        <div className="mt-8 flex flex-col gap-10 border-t border-rule pt-10 lg:mt-0 lg:gap-10 lg:border-0 lg:pt-0">
          {page.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2
                id={`${s.id}-h`}
                className="text-h4 font-medium lg:text-h4-lg"
              >
                {s.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-4 lg:mt-2.5">
                {s.body.map((p) => (
                  <p key={p} className="text-lead lg:text-lead-lg">
                    <LinkifyEmail text={p} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
