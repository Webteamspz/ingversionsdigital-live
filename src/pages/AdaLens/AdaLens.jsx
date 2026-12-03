import { Link } from "react-router-dom";
import { CheckCircle2, Puzzle } from "lucide-react";
import Layout from "../../layouts/Layout";
import SEO from "../../components/SEO/SEO";
import seo from "../../data/seoData";
import data from "../../data/adaLensData";
import styles from "./AdaLens.module.css";

const { hero, stats, features, cta } = data;
const LOC = "ADA Lens";

const AdaLens = () => (
  <>
    <SEO {...seo.adaLens} />
    <Layout header={1} footer={1}>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.tag}>{hero.tag}</span>
          <h1 className={styles.title}>{hero.title}</h1>
          <p className={styles.subtitle}>{hero.subtitle}</p>
          <div className={styles.actions}>
            {data.chromeStoreUrl ? (
              <a
                href={data.chromeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btn}
                data-cta="ada-lens-install"
                data-cta-loc={LOC}
              >
                <Puzzle size={18} aria-hidden="true" /> {hero.install}
              </a>
            ) : (
              <span className={styles.soon}>{hero.comingSoon}</span>
            )}
            <Link to="/ada-lens/privacy" className={styles.secondary}>
              {hero.privacyLink}
            </Link>
          </div>
          <ul className={styles.stats}>
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <h2 className={styles.h2}>{data.featuresTitle}</h2>
          <ul className={styles.features}>
            {features.map((f) => (
              <li key={f.title}>
                <CheckCircle2 size={22} aria-hidden="true" />
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.note}>{data.note}</p>
          <p className={styles.cta}>
            {cta.text}{" "}
            <Link to={cta.link.href} data-cta="ada-lens-contact" data-cta-loc={LOC}>
              {cta.link.label}
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  </>
);

export default AdaLens;
