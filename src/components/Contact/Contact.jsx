import { ArrowRight } from "lucide-react";
import data from "../../data/siteData";
import styles from "./Contact.module.css";

const Contact = () => {
  const { heading, form, infoCards } = data.contact;
  const email = infoCards[0]?.items?.find((item) => item.icon === "email")?.text;

  return (
    <section className={styles.contactSection} id="contact">
      <div className="container">
        <div className={styles.contactPanel}>
          <p className={styles.eyebrow}>{heading}</p>
          <h2 className={styles.contactHeading}>{form.title}</h2>
          <p className={styles.contactCopy}>{form.text}</p>

          <div className={styles.contactActions}>
            <a
              className={styles.primaryAction}
              href={form.callCta.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={form.callCta.label}
              data-cta-loc="Home Contact"
            >
              {form.callCta.label}
              <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </a>
            <a
              className={`${styles.primaryAction} ${styles.emailAction}`}
              href={email ? `mailto:${email}` : "mailto:"}
              data-cta={form.emailCta}
              data-cta-loc="Home Contact"
            >
              {form.emailCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
