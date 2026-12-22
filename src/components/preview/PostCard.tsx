import type { PressEmbed } from "@/theme/content";
import { LABEL } from "./styles";

/** One post: our own card where the platform's frame clips, otherwise the frame. */
export default function PostCard({
  item,
  size,
  fit,
  copy,
}: {
  item: PressEmbed;
  size: { width: number; height: number };
  fit: number;
  copy: boolean;
}) {
  const link = { href: item.href, target: "_blank", rel: "noopener noreferrer", tabIndex: copy ? -1 : undefined };
  return (
    <figure style={{ width: size.width * fit }} className="mr-4 flex shrink-0 flex-col border border-line bg-night">
      <figcaption className="border-b border-line">
        <a
          {...link}
          className={`${LABEL} flex items-center justify-between gap-3 px-4 py-3 text-[10px] text-bone-faint transition-colors hover:text-bone`}
        >
          {item.caption}
          <span aria-hidden>↗</span>
        </a>
      </figcaption>
      <div className="overflow-hidden" style={{ height: size.height * fit }}>
        {item.card ? (
          <a {...link} style={{ ...size, transform: `scale(${fit})` }} className="group/post flex origin-top-left flex-col">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized JPEG */}
            <img src={item.card.image} alt={item.card.alt} loading="lazy" className="aspect-square w-full object-cover" />
            <p className="line-clamp-4 px-5 pt-5 text-[15px] leading-relaxed text-bone-muted">{item.card.excerpt}</p>
            <span className={`${LABEL} mt-auto px-5 pb-5 text-[10px] text-survey transition-colors group-hover/post:text-bone`}>
              View post ↗
            </span>
          </a>
        ) : (
          <iframe
            src={item.src}
            title={item.title}
            loading="lazy"
            style={{ ...size, transform: `scale(${fit})` }}
            className="origin-top-left border-0 bg-soil"
          />
        )}
      </div>
    </figure>
  );
}
