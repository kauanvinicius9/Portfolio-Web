import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import styles from "./contact.module.scss";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  // Regex de nome e email
  const email_regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const name_regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{2,}$/;

  // Mensagem desaparece automaticamente depois de 3 segundos
  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => {
        setStatusMessage("");
        setStatusType("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  // Integração com EmailJS
  async function sendEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name_regex.test(name.trim())) {
      setStatusMessage("Insira um nome válido (mínimo de 02 caracteres)");
      setStatusType("error");
      return;
    }

    if (!email_regex.test(email.trim())) {
      setStatusMessage("Insira um e-mail com formato válido");
      setStatusType("error");
      return;
    }
    setLoading(true);

    try {
      await emailjs.send(
        "service_a4q3tbp",
        "template_i30d3kk",
        {
          name: name,
          email: email,
          message: message,
        },
        "pOPPiKzktnr3je8st"
      );

      setStatusMessage("Mensagem enviada");
      setStatusType("success");
      setName("");
      setEmail("");
      setMessage("");

    } catch (err) {
      console.log("EmailJS Error:", err);
      setStatusMessage("Erro ao enviar e-mail");
      setStatusType("error");

    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={sendEmail}>
      <div className={styles.form__group}>
        <input 
          className={styles.form__input} 
          type="text"
          placeholder="Seu nome" 
          value={name} 
          onChange={(event) => setName(event.target.value)} 
          required 
        />
      </div>

      <div className={styles.form__group}>
        <input 
          className={styles.form__input} 
          type="email" 
          placeholder="Seu e-mail" 
          value={email} 
          onChange={(event) => setEmail(event.target.value)} 
          required
        />
      </div>

      <div className={styles.form__group}>
        <textarea 
          className={
            `${styles.form__input} ${styles['form__input--textarea']}`
          } 
          placeholder="Sua mensagem" 
          rows={5} 
          value={message} 
          onChange={(event) => setMessage(event.target.value)} 
          required
        />
      </div>

      <button 
        className={styles.form__button} 
        type="submit" 
        disabled={
          loading || 
          !message.trim() || 
          !email.trim() || 
          !name.trim()
        } 
        aria-label={loading ? "Enviando mensagem" : "Enviar mensagem"}
      >
         {loading ? (
          <>
            Enviando...
            <FontAwesomeIcon
              icon={faSpinner}
              className={`${styles.form__buttonIcon} ${styles["form__buttonIcon--spin"]}`}
              aria-hidden="true"
            />  
          </>
         ) : (
          <>
            Enviar mensagem
            <FontAwesomeIcon
              icon={faPaperPlane}
              className={styles.form__buttonIcon}
              aria-hidden="true"
            />
          </>
         )}
      </button>

      {statusMessage && (
        <div 
          className={
            `${styles.form__alert} ${statusType === "success" 
              ? styles["form__alert--success"] 
              : styles["form__alert--error"]}`
          }>
          {statusMessage}
        </div>
      )}
    </form>
  );
}
