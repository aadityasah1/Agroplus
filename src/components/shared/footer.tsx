import Link from "next/link";

const footerLinks = {
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "Fruits", href: "/shop?category=Fruits" },
    { label: "Vegetables", href: "/shop?category=Vegetables" },
    { label: "Grains", href: "/shop?category=Grains" },
    { label: "Dairy", href: "/shop?category=Dairy" },
    { label: "Spices", href: "/shop?category=Spices" }
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Delivery Zones", href: "#" },
    { label: "Returns Policy", href: "#" },
    { label: "Contact Us", href: "#" }
  ],
  Trust: [
    { label: "Farmer Transparency", href: "#" },
    { label: "Organic Standards", href: "#" },
    { label: "Secure Checkout", href: "#" },
    { label: "Freshness Guarantee", href: "#" }
  ]
};

export const Footer = () => (
  <footer className="border-t border-slate-100 bg-slate-950 text-slate-300">
    <div className="container-shell py-14">
      <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
        {/* Brand column */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white">
              A+
            </div>
            <div>
              <p className="font-bold text-white">AgroPlus</p>
              <p className="text-xs text-slate-500">Fresh from Indian farms</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Premium grocery delivery for Indian households, connecting customers directly with
            trusted farmers and producers across the country.
          </p>
          {/* Cities */}
          <div className="flex flex-wrap gap-1.5">
            {["Bengaluru", "Mumbai", "Delhi", "Pune", "Hyderabad"].map((city) => (
              <span
                key={city}
                className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-400"
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading} className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-200">{heading}</p>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} AgroPlus. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span>Privacy Policy</span>
          <span>·</span>
          <span>Terms of Service</span>
          <span>·</span>
          <span className="text-brand-500">🌿 Proudly Indian</span>
        </div>
      </div>
    </div>
  </footer>
);
