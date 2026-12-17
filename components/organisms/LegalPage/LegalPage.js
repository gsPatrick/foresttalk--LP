import Logo from "@/components/atoms/Logo/Logo";
import { LEGAL_LINKS } from "@/lib/site";
import styles from "./LegalPage.module.css";

// Marcadores [ASSIM] ficam destacados para o dono achar e preencher.
function Text({ children }) {
  return children.split(/(\[[A-ZÀ-Ú/ ,.-]+\])/).map((part, i) =>
    /^\[[A-ZÀ-Ú/ ,.-]+\]$/.test(part) ? <mark key={i} className={styles.todo}>{part}</mark> : part
  );
}

export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <>
      <header className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <Logo />
          <a href="/" className={styles.back}>← Voltar ao início</a>
        </div>
      </header>
      <main className={styles.main}>
        <article className={styles.article}>
          <h1 className={styles.title}>{title}</h1>
          {updated && <p className={styles.updated}>Última atualização: <Text>{updated}</Text></p>}
          {intro && <p className={styles.intro}><Text>{intro}</Text></p>}
          {sections.map((s) => (
            <section key={s.h} className={styles.sec}>
              <h2>{s.h}</h2>
              {(s.p || []).map((t) => (<p key={t}><Text>{t}</Text></p>))}
              {s.ul && <ul>{s.ul.map((t) => (<li key={t}><Text>{t}</Text></li>))}</ul>}
            </section>
          ))}
        </article>
      </main>
      <footer className={styles.foot}>
        <div className={`container ${styles.footInner}`}>
          <a href="/">Início</a>
          {LEGAL_LINKS.map((l) => (<a key={l.href} href={l.href}>{l.label}</a>))}
        </div>
      </footer>
    </>
  );
}
