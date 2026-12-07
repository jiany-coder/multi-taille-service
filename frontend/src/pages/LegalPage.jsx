import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { breadcrumbSchema, localBusinessSchema } from "@/data/site";

export default function LegalPage({ page }) {
  return (
    <>
      <Seo
        title={page.title}
        description={page.meta}
        path={"/" + page.slug}
        schemas={[localBusinessSchema(), breadcrumbSchema([{ label: "Accueil", to: "/" }, { label: page.h1 }])]}
      />
      <section data-testid={"legal-" + page.slug} className="bg-bone">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:px-10 sm:py-28">
          <Breadcrumbs items={[{ label: "Accueil", to: "/" }, { label: page.h1 }]} />
          <h1 className="mb-6 font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">{page.h1}</h1>
          <p className="mb-10 text-base leading-relaxed text-charcoal/75">{page.intro}</p>
          {page.sections.map((s) => (
            <section key={s.h2} className="mb-8">
              <h2 className="mb-3 font-serif text-2xl font-semibold text-charcoal">{s.h2}</h2>
              {s.paras.map((p, i) => (
                <p key={i} className="mb-2 text-base leading-relaxed text-charcoal/75">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
