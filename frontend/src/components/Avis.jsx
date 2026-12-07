import { AVIS_GOOGLE, NOTE_GOOGLE } from "@/data/avis";

export const Avis = ({ title = "Ce que disent nos clients", count = 2, offset = 0, testid = "avis-clients" }) => {
  const items = Array.from({ length: Math.min(count, AVIS_GOOGLE.length) }, (_, i) => AVIS_GOOGLE[(offset + i) % AVIS_GOOGLE.length]);
  return (
    <section data-testid={testid} className="mx-auto max-w-7xl px-6 pb-16 sm:px-10">
      {items.length > 0 && <h2 className="font-serif text-2xl font-semibold tracking-tight text-forest sm:text-3xl">{title}</h2>}
      <p className="mt-2 text-sm text-charcoal/60">Note de {NOTE_GOOGLE.note}/5 sur {NOTE_GOOGLE.total} avis Google, sur notre fiche d'établissement à Lisieux.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <figure key={a.nom} className="rounded-lg border border-charcoal/10 bg-cream/60 p-6">
            <blockquote className="text-base leading-relaxed text-charcoal/80">« {a.texte} »</blockquote>
            <figcaption className="mt-4 text-sm font-bold text-forest">{a.nom} <span className="font-normal text-charcoal/55">— avis Google, {a.detail}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
