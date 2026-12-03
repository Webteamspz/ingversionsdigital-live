import { Link } from "react-router-dom";
import Layout from "../../layouts/Layout";
import SEO from "../../components/SEO/SEO";
import seo from "../../data/seoData";
import data from "../../data/adaLensData";
import styles from "../Legal/Legal.module.css";

const { privacy } = data;

const AdaLensPrivacy = () => (
  <>
    <SEO {...seo.adaLensPrivacy} />
    <Layout header={1} footer={1}>
      <div className={styles.legalPage}>
        <div className={styles.legalHeroWrap}>
          <div className="container">
            <div className={styles.legalHero}>
              <span className={styles.legalTag}>{privacy.tag}</span>
              <h1>{privacy.title}</h1>
              <p className={styles.legalIntro}>{privacy.intro}</p>
            </div>
          </div>
        </div>

        <div className="container">
          <div className={styles.legalSections}>
            {privacy.sections.map((s) => (
              <div key={s.id} className={styles.legalSection}>
                <span className={styles.legalCornerFold} aria-hidden="true" />
                <div className={styles.legalSectionHead}>
                  <h2 id={s.id}>{s.heading}</h2>
                </div>
                <div className={styles.legalSectionBody}>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p>
            <Link to="/ada-lens">Back to ADA Lens</Link>
          </p>
        </div>
      </div>
    </Layout>
  </>
);

export default AdaLensPrivacy;
