import { ArrowRight } from "lucide-react";
import { bottomCta } from "../../data/pricingData";
import styles from "./PricingBottomCta.module.css";

const PricingBottomCta = ({ cta = bottomCta }) => (
  <section className={styles.section} aria-labelledby="bottom-cta-title">
    <div className="container">
      <div className={styles.card}>
        <h2 id="bottom-cta-title" className={styles.title}>
          {cta.title}
        </h2>
        <p className={styles.text}>{cta.text}</p>
        <div className={styles.actions}>
          <a
            className={styles.primary}
            href={cta.primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={cta.primaryCta}
            data-cta-loc="Pricing Bottom CTA"
          >
            {cta.primaryCta}
            <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </a>
          {cta.secondaryCta && (
            <a
              className={styles.secondary}
              href={cta.secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={cta.secondaryCta}
              data-cta-loc="Pricing Bottom CTA"
            >
              {cta.secondaryCta}
            </a>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default PricingBottomCta;
