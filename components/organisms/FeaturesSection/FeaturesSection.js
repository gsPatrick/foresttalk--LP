"use client";
import useReveal from "@/hooks/useReveal";
import { FEATURES } from "@/lib/site";
import styles from "./FeaturesSection.module.css";

export default function FeaturesSection() {
  const head = useReveal();
  const grid = useReveal();
  return (
    <section className={styles.section} id="novidades">
      <div className="container">
        <header className={styles.head} ref={head} data-reveal>
          <p className={styles.kicker}>Novidades</p>
          <h2 className={`chunk ${styles.title}`}>Muito além dos jogos</h2>
          <p className={styles.sub}>Aulas com IA, músicas, uma coleção de animais e trajes para os mascotes.</p>
        </header>
        <ul className={styles.grid} ref={grid} data-reveal>
          {FEATURES.map((f) => (
            <li key={f.title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.premium && <span className={styles.badge}>Premium</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
