import { useState, useEffect } from "react";
import { ProjectsSection } from "../components/projectsSection";
import { StacksSection } from "../components/stacksSection";
import { Contact } from "../components/contact";
import { Footer } from "../components/footer";
import { SpinnerLoading } from "../components/loadings/spinnerLoad";

import styles from "./home.module.scss";

export function Home() {
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (isPageLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <SpinnerLoading />
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.hero}>
        <div className={styles.hero__body}>
          <div className={styles.hero__content}>
            <div className={styles.hero__about}>
              <img
                src="/image.webp"
                alt="Foto de perfil"
                className={styles.hero__image}
                loading="lazy"
              />

              <h1 className={styles.hero__name}>Kauan Vinícius</h1>
              <p className={styles.hero__description}>
                Desenvolvedor Full-Stack
              </p>

              <div className={styles.hero__actions}>
                <a
                  href="/professional-profile-kauan-vinicius.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                  aria-label="Visualizar currículo"
                >
                  Perfil Profssional
                </a>
                <a
                  href="#contact"
                  className={styles.btnSecondary}
                  aria-label="Ir para contato"
                >
                  Contato
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={styles.aboutSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Sobre</h2>

          <div className={styles.aboutSection__text}>
            <p>
              Me chamo Kauan Vinícius, tenho 18 anos e sou Técnico em
              Desenvolvimento de Sistemas formado pelo SENAI Campinas - Roberto
              Mange. Em Fevereiro de 2027, iniciarei o ensino superior em
              Ciência da Computação na UniMetrocamp Wyden.
            </p>

            <p>
              Atuo há 1 ano na Bosch Campinas, onde iniciei como Jovem Aprendiz
              e hoje atuo como Meio Oficial. Tenho experiência em análise de
              dados e desenvolvimento de software, focado em interfaces visuais.
            </p>

            <p>
              Sou movido por desafios, possuo inglês avançado, estudando na
              Cidadão Pró-Mundo (CPM) iniciado em Fevereiro de 2024, finalizando
              em Julho de 2028. Atualmente estou expandindo meus conhecimentos
              em Inteligência Artificial e Machine Learning.
            </p>
          </div>
        </div>
      </section>

      {/* Componentes */}
      <ProjectsSection />
      <StacksSection />

      <section id="contact" className={styles.contactSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Contato</h2>

          <div className={styles.contactWrapper}>
            <Contact />
          </div>
        </div>
      </section>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}
