import { COIN_PACKS } from "@/lib/site";
import styles from "./CoinPacks.module.css";

export default function CoinPacks() {
  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Precisa de moedas? Pacotes opcionais</h3>
      <ul className={styles.list}>
        {COIN_PACKS.map((c) => (
          <li key={c.coins} className={styles.item}>
            {c.badge && <span className={styles.badge}>{c.badge}</span>}
            <span className={styles.emoji} aria-hidden="true">{c.emoji}</span>
            <b>{c.coins}</b><small>moedas</small>
            <span className={styles.price}>{c.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
