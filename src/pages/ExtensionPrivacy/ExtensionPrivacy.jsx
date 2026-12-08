import { Link } from "react-router-dom";
import Layout from "../../layouts/Layout";
import SEO from "../../components/SEO/SEO";
import seo from "../../data/seoData";
import extensions, { extensionCopy as copy } from "../../data/extensionsData";
import styles from "../Legal/Legal.module.css";

// Extension privacy policy: the site's legal hero, then plain text.
const ExtensionPrivacy = ({ slug }) => {
  const ext = extensions[slug];
  const { privacy } = ext;

  return (
    <>
      <SEO {...seo[`${slug}/privacy`]} />
      <Layout header={1} footer={1}>
        <div className={styles.legalPage}>
          <div className={styles.legalHeroWrap}>
            <div className="container">
              <div className={styles.legalHero}>
                <span className={styles.legalTag}>Legal</span>
                <h1>{privacy.title}</h1>
                <p className={styles.legalIntro}>{privacy.intro}</p>
                {privacy.updated && (
                  <p className={styles.legalIntro}>
                    {copy.updatedLabel}: {privacy.updated}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className={`container ${styles.legalBody}`}>
            {privacy.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </section>
            ))}
            <p>
              <Link to={`/${slug}`}>
                {copy.backTo} {ext.name}
              </Link>
            </p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default ExtensionPrivacy;
