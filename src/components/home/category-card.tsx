import { Route } from "next";
import Link from "next/link";

const categoryEmojis: Record<string, string> = {
  Fruits: "🥭",
  Vegetables: "🥦",
  Grains: "🌾",
  Dairy: "🥛",
  Spices: "🌶️"
};

export const CategoryCard = ({
  name,
  subtitle,
  href,
  accent,
  emoji
}: {
  name: string;
  subtitle: string;
  href: Route;
  accent: string;
  emoji?: string;
}) => (
  <Link
    href={href}
    className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
  >
    <div className={`rounded-[26px] bg-gradient-to-br ${accent} p-5`}>
      <div className="rounded-[22px] border border-white/70 bg-white/70 p-5 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/80">
        {/* Emoji icon */}
        <div className="mb-3 text-4xl transition-transform duration-300 group-hover:scale-110">
          {emoji ?? categoryEmojis[name] ?? "🌿"}
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-600">
          Category
        </p>
        <h3 className="mt-2 text-xl font-bold text-slate-950">{name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{subtitle}</p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand-600">
          Browse now
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  </Link>
);
