import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const RelatedLinks = ({ title, items, testid }) => {
  if (!items || !items.length) return null;
  return (
    <section data-testid={testid} className="mx-auto max-w-7xl px-6 pb-16 sm:px-10">
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-forest sm:text-3xl">{title}</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <Link key={it.to} to={it.to} className="group flex h-full flex-col justify-between rounded-lg border border-charcoal/10 bg-bone px-5 py-4 transition-colors hover:border-ember/40">
            <span className="font-sans text-base font-bold text-forest group-hover:text-ember">{it.label}</span>
            {it.sub && <span className="mt-2 line-clamp-2 text-sm text-charcoal/60">{it.sub}</span>}
            <ArrowRight className="mt-3 h-4 w-4 text-charcoal/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ember" />
          </Link>
        ))}
      </div>
    </section>
  );
};
