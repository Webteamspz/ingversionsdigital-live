import { Link } from "react-router-dom";
import Layout from "../../layouts/Layout";
import SEO from "../../components/SEO/SEO";
import seo from "../../data/seoData";
import extensions, { extensionCopy as copy } from "../../data/extensionsData";
import pages from "../../data/servicePagesData";
import styles from "../Legal/Legal.module.css";
import local from "./ExtensionPrivacy.module.css";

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
                <span className={styles.legalTag}>{copy.privacyTag}</span>
                <h1>{privacy.title}</h1>
                <p className={styles.legalIntro}>{privacy.intro}</p>
                {privacy.updated && (
                  <p className={local.updated}>
                    {copy.updatedLabel} {privacy.updated}
                  </p>
                )}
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
                    {s.paragraphs?.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {s.items && (
                      <ul>
                        {s.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className={local.back}>
              <Link to={`/${slug}`}>
                {copy.privacyBack} {pages[slug].title}
              </Link>
            </p>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default ExtensionPrivacy;
