import { useState, useEffect } from "react";
import { SkeletonCardStacksLoad } from "./loadings/skeletonCardStacksLoad";
import { stacks } from "../data/stacks";
import { StackCard } from "./stacksCards";
import styles from "./stacksSection.module.scss";
import type { Stacks } from "../types/stacks";

export function StacksSection() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="stacks" className={styles.hero}>
      <div className={styles.hero__container}>
        <h2 className={styles.hero__title}>Habilidades</h2>

        <div className={styles.stackGrid}>
          {isLoading ? (
            <>
              <SkeletonCardStacksLoad />
              <SkeletonCardStacksLoad />
              <SkeletonCardStacksLoad />
            </>
          ) : (
            stacks.map((stack: Stacks) => (
              <StackCard key={stack.id} stack={stack} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
