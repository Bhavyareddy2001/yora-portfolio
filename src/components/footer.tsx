import { NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/20 bg-obsidian px-6 py-14 md:px-12">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-4xl font-medium tracking-[0.28em] text-ivory">
            YORA<span className="text-gold">.</span>
          </p>
          <p className="mt-3 text-[0.64rem] uppercase tracking-[0.34em] text-gold">Design beyond ordinary.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[0.7rem] uppercase tracking-[0.24em] text-stone transition-colors hover:text-ivory">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-stone/70">© {new Date().getFullYear()} YORA. All rights reserved.</p>
      </div>
    </footer>
  );
}
