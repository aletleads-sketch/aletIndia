import Image from "@/components/smart-image";
import type { Achievement } from "@/lib/content";

/** Award badges; a badge with a review page links to it and shows its star rating underneath. */
export function AchievementBadges({ items, imageClass }: { items: Achievement[]; imageClass: string }) {
  return (
    <ul className="mt-8 flex flex-wrap items-start gap-6">
      {items.map((item) => {
        const badge = (
          <>
            <Image src={item.src} alt={item.alt} width={220} height={220} className={`${imageClass} w-auto object-contain transition duration-300 hover:scale-105`} />
            {item.rating ? (
              <span className="mt-2 block max-w-[10rem] text-center text-xs font-bold leading-snug text-ink/70">
                <span className="text-amber-500" aria-hidden="true">★</span> {item.rating}
              </span>
            ) : null}
          </>
        );
        return (
          <li key={item.src} className="flex flex-col items-center">
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center" aria-label={`${item.alt}${item.rating ? `, ${item.rating}` : ""} (opens in a new tab)`}>
                {badge}
              </a>
            ) : (
              badge
            )}
          </li>
        );
      })}
    </ul>
  );
}
