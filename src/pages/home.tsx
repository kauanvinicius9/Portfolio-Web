import { useState, useEffect } from "react";
import { ProjectsSection } from "../components/projectsSection";
import { StacksSection } from "../components/stacksSection";
import { Contact } from "../components/contact";
import { Footer } from "../components/footer";
import { SpinnerLoading } from "../components/loadings/spinnerLoad";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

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
                Desenvolvedor de Software
              </p>

              <div className={styles.hero__actions}>
                <a
                  href="/professional-profile-kauan-vinicius.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.buttonPrimary}
                  aria-label="Visualizar currículo"
                >
                  Currículo
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className={styles.buttonIcon}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#contact"
                  className={styles.buttonSecondary}
                  aria-label="Mande-me uma mensagem"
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
              Me chamo Kauan Vinícius, tenho 18 anos e sou Técnico em Desenvolvimento de Sistemas
              formado pelo SENAI Campinas – Roberto Mange. Em fevereiro de 2027, inicio o curso superior
              em Ciência da Computação na UniMetrocamp Wyden.
            </p>

            <p>
              Atuo há 1 ano na Bosch Campinas, onde comecei como Jovem Aprendiz e hoje exerço a função
              de Meio Oficial. Sou desenvolvedor de software com foco em frontend, análise de dados, 
              ecossistema Microsoft e aplicação de automações com Inteligência Artificial.
            </p>

            <p>
              Movido por desafios e aprendizado contínuo, possuo inglês avançado pela Cidadão Pró-Mundo (CPM),
              com início em fevereiro de 2024 e previsão de conclusão em julho de 2028.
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
