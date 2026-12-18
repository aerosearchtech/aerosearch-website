import Wordmark from "@/components/ui/Wordmark";
import { previewNav } from "@/theme/preview";
import { COLUMN, LABEL } from "./styles";

export default function PreviewNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-bone/10 bg-night/55 backdrop-blur-xl backdrop-saturate-150">
      <nav className={`${COLUMN} flex h-[72px] items-center justify-between gap-6`}>
        <Wordmark href="#top" />
        <div className="hidden gap-9 text-sm text-bone-muted lg:flex">
          {previewNav.links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-bone">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href={previewNav.cta.href}
          className={`${LABEL} hidden border border-bone px-4 py-3 text-bone transition-colors hover:bg-bone hover:text-night sm:block`}
        >
          {previewNav.cta.label} →
        </a>
      </nav>
    </header>
  );
}
