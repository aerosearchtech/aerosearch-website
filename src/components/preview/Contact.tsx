import Reveal from "@/components/ui/Reveal";
import { previewContact as c } from "@/theme/preview";
import { COLUMN, CONDENSED, LABEL } from "./styles";

/** One line and one way in: a button, or the same link as a code to scan. */
export default function Contact() {
  return (
    <section id={c.id} className="border-t border-line bg-soil">
      <div className={`${COLUMN} py-24 md:py-32`}>
        <Reveal>
          <h2 className={`${CONDENSED} text-[clamp(56px,8vw,128px)] text-bone`}>{c.title}</h2>
          <div className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:gap-10">
            <a
              href={c.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${LABEL} inline-block bg-bone px-8 py-4 text-night transition-opacity hover:opacity-85`}
            >
              {c.link.label} ↗
            </a>
            <span className={`${LABEL} text-[10px] text-bone-faint md:pb-4`}>or</span>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, vector file */}
              <img src={c.qr.src} alt={c.qr.alt} className="block w-48" />
              <figcaption className={`${LABEL} mt-3 text-[10px] text-bone-faint`}>{c.qr.caption}</figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
