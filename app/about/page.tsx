import type { Metadata } from "next";
import Portrait from "@/components/Portrait";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Josh Wade is Co-Founder and Chief AI Officer at McCarthy's AI. He studied engineering at Queen's University and worked as an engineering consultant before that.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className={`wrap ${styles.intro}`}>
      <div className={styles.text}>
        <h1 className="title">About me</h1>
        <div className={`prose ${styles.copy}`}>
          <p>
            I studied computer engineering and applied math at Queen&rsquo;s
            University, then worked as an engineering consultant on energy and
            manufacturing projects, which is where I learned how big systems
            work.
          </p>
          <p>
            Now I&rsquo;m Co-Founder and Chief AI Officer at McCarthy&rsquo;s AI,
            an AI consulting and training company.
          </p>
        </div>
      </div>
      <Portrait className={styles.portrait} priority />
    </section>
  );
}
