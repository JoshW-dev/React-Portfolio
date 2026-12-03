import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getWork, work, type Work } from "@/lib/work";
import { site } from "@/lib/site";
import { mediaFor } from "@/lib/media";
import CallReplay from "@/components/CallReplay";
import TwinCompare from "@/components/TwinCompare";
import TransitionLink from "@/components/TransitionLink";
import HeroNudge from "@/components/HeroNudge";
import HeroFrame from "@/components/film/HeroFrame";
import { heroSketch } from "@/components/film/HeroSketch";
import RingsBackdrop from "@/components/rings/RingsBackdrop";
import { loopForFrame, motionForFrame } from "@/lib/film";
import { breakdowns } from "@/components/breakdown/registry";
import styles from "./project.module.css";

/** The figure under the title. Returns the project image, or null when there isn't one. */
function Figure({ item }: { item: Work }) {
  if (item.slug === "alltus") {
    return (
      <figure className={styles.figure}>
        <CallReplay />
        <figcaption className="small muted">
          A made-up caller with made-up details, replayed to show how a call runs. The real
          agents run on Twilio and ElevenLabs.
        </figcaption>
      </figure>
    );
  }
  if (item.slug === "cubesat") return null;
  if (item.slug === "production-lines") {
    return (
      <figure className={styles.figure}>
        <TwinCompare />
        <figcaption className="small muted">
          An illustration, not the real plant. Drag across it to move between the line and
          its model.
        </figcaption>
      </figure>
    );
  }
  if (!item.image) return null;
  // The page already opens on this picture.
  if (item.frame && item.frame.src === item.image.src) return null;
  const media = mediaFor(item.slug);
  const still = media.hero ?? item.image;
  return (
    <figure className={styles.figure}>
      {media.video ? (
        <video
          className={styles.image}
          src={media.video}
          poster={still.src}
          width={1280}
          height={800}
          muted
          loop
          playsInline
          autoPlay
          aria-label={item.image.alt}
        />
      ) : (
        <Image
          src={still.src}
          alt={item.image.alt}
          width={still.width}
          height={still.height}
          preload
          sizes="(max-width: 1100px) 100vw, 1040px"
          className={styles.image}
        />
      )}
    </figure>
  );
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  const path = `/projects/${item.slug}`;
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "en_CA",
      url: path,
      title: item.title,
      description: item.summary,
      ...(item.image ? { images: [item.image.src] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const Breakdown = breakdowns[item.slug];
  const index = work.findIndex((w) => w.slug === item.slug);
  const next = work[(index + 1) % work.length];

  const facts: { term: string; value: string }[] = [];
  if (item.industry) facts.push({ term: "Industry", value: item.industry });
  if (item.years) facts.push({ term: "Years", value: item.years });
  if (item.stack?.length) facts.push({ term: "Built with", value: item.stack.join(", ") });

  const frame = item.frame;

  return (
    <article
      className={frame ? styles.page : `section--tight ${styles.page}`}
      data-theme={item.dark ? "dark" : undefined}
    >
      {frame ? (
        // The film's frame for this project, with the title where the film's caption sat.
        // data-film puts the site header over it in white (see globals.css).
        <header className={item.live ? `${styles.hero} ${styles.heroFull}` : styles.hero} data-film>
          {item.live === "rings" ? (
            // Framed a little left of centre, so narrow screens keep the funnel's edge in view.
            // A screen wider than 2:1 crops more from the top, so the outer red band stays in view.
            <RingsBackdrop
              poster={frame.src}
              alt={frame.alt}
              position={[0.3, 0.7]}
              preload
              sketch={heroSketch(frame.src, [0.3, 0.7])}
            />
          ) : (
            <HeroFrame
              src={frame.src}
              alt={frame.alt}
              motion={frame.motion ?? motionForFrame(frame.src)}
              loop={loopForFrame(frame.src)}
              sketch={heroSketch(frame.src)}
            />
          )}
          <div className={`wrap ${styles.heroText}`} data-hero-text>
            <TransitionLink href="/projects" className={`link small ${styles.back}`}>
              All projects
            </TransitionLink>
            <h1 className={`title ${styles.heroTitle}`}>{item.title}</h1>
            <p className={`lede ${styles.summary}`}>{item.summary}</p>
          </div>
        </header>
      ) : (
        <div className="wrap">
          <TransitionLink href="/projects" className={`link small ${styles.back}`}>
            All projects
          </TransitionLink>
          <header className={styles.head}>
            <h1 className="title">{item.title}</h1>
            <p className={`lede ${styles.summary}`}>{item.summary}</p>
          </header>
        </div>
      )}

      {/* A breakdown runs the full width of the screen, outside the wrap. */}
      {Breakdown ? <Breakdown className={frame ? styles.breakdownAfterHero : styles.breakdown} /> : null}
      {frame && Breakdown ? <HeroNudge /> : null}

      <div className="wrap">
        <Figure item={item} />

        <div className={Breakdown ? `${styles.cols} ${styles.colsAfterBreakdown}` : styles.cols}>
          <div className={`prose ${styles.body}`}>
            {item.body.map((p, i) => (
              <p key={i} className={i === 0 ? "lede" : undefined}>
                {p}
              </p>
            ))}
          </div>

          <aside className={styles.side}>
            {facts.length > 0 ? (
              <dl className={styles.facts}>
                {facts.map((f) => (
                  <div key={f.term} className={styles.fact}>
                    <dt className="muted">{f.term}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {item.links.length > 0 ? (
              <div className={styles.actions}>
                {item.links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    className={i === 0 ? "btn" : "btn btn--quiet"}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ) : null}
          </aside>
        </div>

        <TransitionLink href={`/projects/${next.slug}`} className={styles.next}>
          <span className="small muted">Next</span>
          <span className="h2">{next.title}</span>
        </TransitionLink>
      </div>
    </article>
  );
}
