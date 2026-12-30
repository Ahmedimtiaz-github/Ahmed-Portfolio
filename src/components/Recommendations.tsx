import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile, recommendations } from "@/data/profile";

/**
 * First letter of the last two words of the name (or of the only word).
 * e.g. "Muhammad Sheraz Yaseen" -> "SY", "Hamza Janjua" -> "HJ".
 */
function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright";

function QuoteIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 text-violet" fill="currentColor">
      <path d="M9.6 5C6 6.6 3.5 9.9 3.5 14v5h6.6v-6.6H6.8c0-2.6 1.4-4.6 3.8-5.7L9.6 5Zm10 0C16 6.6 13.5 9.9 13.5 14v5h6.6v-6.6h-3.3c0-2.6 1.4-4.6 3.8-5.7L19.6 5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Recommendations() {
  return (
    <section id="recommendations" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="04 · Recommendations"
            title="What People Say"
            description="Recommendations from managers and colleagues at Neuronix Technologies."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {recommendations.map((rec, i) => (
            <Reveal key={rec.name} delay={i * 80} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-edge bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <QuoteIcon />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-dim">
                  <p>{rec.text}</p>
                </blockquote>
                <hr className="my-5 border-edge" />
                <figcaption className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-edge-bright bg-surface-2 font-mono text-sm font-semibold text-accent-bright"
                  >
                    {initials(rec.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">{rec.name}</p>
                    <p className="mt-0.5 text-xs leading-snug text-ink-dim">{rec.role}</p>
                  </div>
                  <a
                    href={rec.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${rec.name} on LinkedIn`}
                    className={`shrink-0 rounded-md p-2 text-ink-dim hover:text-accent-bright transition-colors ${focusRing}`}
                  >
                    <LinkedInIcon />
                  </a>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={profile.recommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block rounded-full border border-edge-bright px-6 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent-bright transition-colors ${focusRing}`}
          >
            See all recommendations on LinkedIn
          </a>
        </Reveal>
      </div>
    </section>
  );
}
