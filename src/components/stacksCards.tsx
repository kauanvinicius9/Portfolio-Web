import type { Stacks } from "../types/stacks";
import styles from "./stacksCards.module.scss";

interface Props {
  stack: Stacks;
}

export function StackCard({ stack }: Props) {
  return (
    <div className={styles.card}>
      <img 
        src={stack.image} 
        alt={`Logo da ferramenta ${stack.name}`} 
        className={styles.card__image}
        loading="lazy"
      />
      <div className={styles.card__body}>
        <h3 className={styles.card__name}>{stack.name}</h3>
        <p className={styles.card__description}>{stack.description}</p>
      </div>
    </div>
  );
}
