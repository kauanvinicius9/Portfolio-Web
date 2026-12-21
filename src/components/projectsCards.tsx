import type { Projects } from "../types/projects";
import styles from "./projectsCards.module.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

interface Props {
  project: Projects;
}

export function ProjectCard({ project }: Props) {
  // Regra visual para botões
  const hasLive = Boolean(project.online && project.urlLive);

  return (
    <div className={styles.card}>
      <div className={styles.card__body}>
        <div>
          <div className={styles.card__header}>
            <h3 className={styles.card__name}>{project.name}</h3>
            {project.online && (
              <span className={styles.card__badge}>Online</span>
            )}
          </div>
        </div>

        <p className={styles.card__description}>{project.description}</p>

        <img
          src={project.image}
          alt={`Imagem do projeto ${project.name}`}
          className={styles.card__image}
          loading="lazy"
        />

        <p className={styles.card__efficiency}>{project.efficiency}</p>

        <div className={styles.card__tags}>
          {project.tag.map((tag) => (
            <span key={tag} className={styles.card__tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.card__actions}>
          {project.online && project.urlLive && (
            <a
              href={project.urlLive}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card__buttonUrlLive}
              aria-label={`Acessar o site do ${project.name}`}
            >
              Acessar site
              <FontAwesomeIcon
                icon={faGlobe}
                className={styles.card__buttonIcon}
                aria-hidden="true"
              />
            </a>
          )}

          <a
            href={project.urlRepository}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.card__buttonUrlRepository} ${
              !hasLive ? styles["card__buttonUrlRepository--solo"] : ""
            }`}
            aria-label={`Ver código do projeto ${project.name}`}
          >
            Ver código
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              className={styles.card__buttonIcon}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
