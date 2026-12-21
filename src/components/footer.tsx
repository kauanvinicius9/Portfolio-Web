import styles from "./footer.module.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__socials}>
          <a 
            href="https://github.com/kauanvinicius9" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="GitHub" 
            className={styles.footer__socialLink} 
            title="GitHub"
          >
            <FontAwesomeIcon 
              icon={faGithub}  
              className={styles.footer__icon}
              aria-hidden="true"
            />
          </a>

          <a 
            href="https://www.linkedin.com/in/kauan-vin%C3%ADcius-603754417" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="LinkedIn" 
            className={styles.footer__socialLink} 
            title="LinkedIn"
          >
            <FontAwesomeIcon 
              icon={faLinkedin} 
              className={styles.footer__icon} 
              aria-hidden="true"
            />
          </a>

          <a 
            href="https://www.instagram.com/kauanviniciusl08?igsh=MTA1czhyN3liM3l0NQ==" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Instagram"
            className={styles.footer__socialLink} 
            title="Instagram"
          >
            <FontAwesomeIcon 
              icon={faInstagram} 
              className={styles.footer__icon}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className={styles.footer__linkRepository}>
          <p>Desenvolvido em React</p>
          <a 
            href="https://www.github.com/kauanvinicius9/Portfolio-Web" 
            aria-label="Ver código do portfólio"
          >
              Ver código do projeto
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className={styles.footer__linkRepository_icon}
              />
          </a>
        </div>

        <div className={styles.footer__copyright}>
          &copy; {year} Portfolio | Kauan Vinícius
        </div>
      </div>
    </footer>
  );
}
