import React from "react";
import styles from "./notFound.module.scss";
import { useEffect } from "react";

export const NotFound: React.FC = () => {
    // Título da página
    useEffect(() => {
        document.title = "404 | Página Não Encontrada"
    }, []);

    return (
        <div className={styles.container}>
            <h1>404</h1>
            <h2>Página não encontrada</h2>
            <p>A página que você está procurando não existe ou foi movida</p>
            <a 
                href="/" 
                className={styles.homePage} 
                aria-label="Voltar ao início">Voltar para a página inicial
            </a>
        </div>
    );
};