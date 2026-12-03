import Link from "@/components/TransitionLink";
import FilmScroll from "@/components/FilmScroll";
import Portrait from "@/components/Portrait";
import ProjectGrid from "@/components/ProjectGrid";
import { work } from "@/lib/work";
import styles from "./home.module.css";

/** Each project page's hero picture, so the film can load it while it rests on the stop. */
const frames: Record<string, string> = Object.fromEntries(
  work.flatMap((w) => (w.frame ? [[`/projects/${w.slug}`, w.frame.src]] : [])),
);

const jobs = [
  {
    years: "2023 to now",
    role: "AI engineering and consulting",
    place: "Startups, government and small business",
    note: "AI products, agents and growth systems built with companies in education, government and consulting.",
  },
  {
    years: "2024 to now",
    role: "Chief AI officer",
    place: "McCarthy\u2019s, formerly Verta Labs",
    note: "AI consulting and training: audits, custom builds and team training for businesses in Canada and the U.S.",
  },
  {
    years: "2026 to now",
    role: "Voice and chat agents",
    place: "Alltus",
    note: "Agents that answer residents\u2019 questions, on phone lines that take more than 100,000 calls a year.",
  },
  {
    years: "2023 to 2026",
    role: "AI and GTM engineering",
    place: "Disco",
    note: "Built the AI course builder and the automation behind sales and marketing. Cut chat response times 75% and cost 58%.",
  },
  {
    years: "2021 to 2023",
    role: "Engineering consultant",
    place: "Energy and manufacturing projects",
    note: "Led the design sessions that cut $300M+ from a hydrogen plant\u2019s budget, and cut downtime 35% on two production lines.",
  },
  {
    years: "2020 to 2021",
    role: "Chief technical officer, satellite project",
    place: "Queen\u2019s Space Engineering Team",
    note: "Led 35 students designing and building a CubeSat.",
  },
  {
    years: "2019 to 2020",
    role: "Software developer",
    place: "Centre for Advanced Computing",
    note: "Led the build and launch of a mental health startup\u2019s web platform in four months.",
  },
  {
    years: "2016 to 2021",
    role: "B.A.Sc., Computer Engineering and Applied Mathematics",
    place: "Queen\u2019s University",
    note: "",
  },
];

export default function Home() {
  return (
    <>
      <h1 className="sr">Josh Wade, AI engineer</h1>
      <FilmScroll frames={frames} />

      <section className={`wrap ${styles.more}`}>
        <div className={styles.head}>
          <h2 className="h2">What I&rsquo;ve built</h2>
          <Link className="link" href="/projects">
            See all {work.length}
          </Link>
        </div>
        <ProjectGrid items={work.slice(0, 12)} />
        <p className={styles.all}>
          <Link className="btn" href="/projects">
            See all {work.length} projects
          </Link>
        </p>
      </section>

      <section className="wrap section rule">
        <div className={styles.about}>
          <figure className={styles.portrait}>
            <Portrait className={styles.photo} />
            <figcaption className="small muted">
              The background moves on the shader I wrote for{" "}
              <Link className="link" href="/projects/in-search-of-light">
                In Search of Light
              </Link>
              .
            </figcaption>
          </figure>
          <div className={styles.aboutText}>
            <h2 className="h2">About me</h2>
            <div className="prose">
              <p>
                I studied computer engineering and applied math at Queen&rsquo;s, and spent my
                last year there as CTO of a 35-student team building a satellite. After school I
                worked as an engineering consultant on a hydrogen plant, a ship refit and a
                couple of factory lines. Since then I&rsquo;ve taken that work into AI, building
                projects with companies in education, government and small business.
              </p>
              <p>
                Lately that&rsquo;s meant voice and chat agents for county governments with
                Alltus. I also work as chief AI officer at McCarthy&rsquo;s, an AI consulting company. Outside of work I&rsquo;m usually making something,
                and lately that&rsquo;s been games and a simulation of how societies form. I
                also paint, mostly by pouring acrylics and seeing what gravity does.
              </p>
            </div>
            <Link className="link" href="/about">
              More about me
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section rule">
        <div className={styles.head}>
          <h2 className="h2">Experience</h2>
          <Link className="link" href="/resume">
            Read the resume
          </Link>
        </div>
        <ol className={styles.jobs}>
          {jobs.map((job) => (
            <li key={job.years + job.role}>
              <span className={`muted ${styles.years}`}>{job.years}</span>
              <span className={styles.role}>
                <strong>{job.role}</strong>
                <span className="muted">{job.place}</span>
              </span>
              <span className={styles.result}>{job.note}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
