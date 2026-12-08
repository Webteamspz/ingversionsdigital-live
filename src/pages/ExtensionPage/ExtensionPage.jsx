import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, X } from "lucide-react";
import Layout from "../../layouts/Layout";
import SEO from "../../components/SEO/SEO";
import FAQ from "../../components/FAQ/FAQ";
import seo from "../../data/seoData";
import pages from "../../data/servicePagesData";
import extensions, { extensionCopy as copy } from "../../data/extensionsData";
import styles from "./ExtensionPage.module.css";

// A screenshot that opens full screen when clicked, or a placeholder box until it exists.
const Shot = ({ img, alt, onOpen, className = "" }) =>
  img ? (
    <button
      type="button"
      className={`${styles.shot} ${className}`}
      onClick={() => onOpen({ src: img, alt })}
      aria-label={`${alt}. ${copy.enlarge}`}
    >
      <img src={img} alt="" width="400" height="800" loading="lazy" decoding="async" />
    </button>
  ) : (
    <div
      className={`${styles.shot} ${styles.placeholder} ${className}`}
      role="img"
      aria-label={alt}
    >
      {copy.placeholder}
    </div>
  );

const ExtensionPage = ({ slug }) => {
  const page = pages[slug];
  const ext = extensions[slug];
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(null);

  const openShot = (shot) => {
    setOpen(shot);
    dialogRef.current?.showModal();
  };
  const closeShot = () => dialogRef.current?.close();

  const download = ext.storeUrl ? (
    <a
      href={ext.storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.btnPrimary}
      data-cta={copy.download}
      data-cta-loc={`${ext.name} Hero`}
    >
      <Download size={18} strokeWidth={2.5} aria-hidden="true" />
      {copy.download}
    </a>
  ) : (
    <span className={`${styles.btnPrimary} ${styles.btnDisabled}`} aria-disabled="true">
      <Download size={18} strokeWidth={2.5} aria-hidden="true" />
      {copy.downloadSoon}
    </span>
  );

  return (
    <>
      <SEO {...seo[slug]} />
      <Layout header={1} footer={1}>
        <main>
          <section className={styles.hero}>
            <div className={`container ${styles.heroGrid}`}>
              <div>
                <span className={styles.tag}>
                  {ext.name} · {copy.tag}
                </span>
                <h1 className={styles.title}>{page.h1}</h1>
                <p className={styles.intro}>{page.intro}</p>
                <div className={styles.actions}>
                  {download}
                  <Link to={`/${slug}/privacy`} className={styles.textLink}>
                    {copy.privacyLink}
                  </Link>
                </div>
                <p className={styles.fine}>{copy.fine}</p>
              </div>
              <Shot
                img={ext.heroImg.src}
                alt={ext.heroImg.alt}
                onOpen={openShot}
                className={styles.heroShot}
              />
            </div>
          </section>

          <section className={styles.section} aria-labelledby="checks-heading">
            <div className="container">
              <div className={styles.head}>
                <span className={styles.eyebrow}>{copy.checksEyebrow}</span>
                <h2 id="checks-heading" className={styles.h2}>
                  {ext.checksHeading}
                </h2>
              </div>
              <ul className={styles.checks}>
                {ext.checks.map((c) => (
                  <li key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="steps-heading">
            <div className="container">
              <div className={styles.head}>
                <span className={styles.eyebrow}>{copy.stepsEyebrow}</span>
                <h2 id="steps-heading" className={styles.h2}>
                  {copy.stepsHeading}
                </h2>
              </div>
              <ol className={styles.steps}>
                {ext.steps.map((st) => (
                  <li key={st.title}>
                    <Shot img={st.img} alt={st.alt} onOpen={openShot} />
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {ext.ai && (
            <section className={styles.section} aria-labelledby="ai-heading">
              <div className={`container ${styles.split}`}>
                <div>
                  <span className={styles.eyebrow}>{ext.ai.eyebrow}</span>
                  <h2 id="ai-heading" className={`${styles.h2} ${styles.left}`}>
                    {ext.ai.heading}
                  </h2>
                  <p className={styles.sub}>{ext.ai.intro}</p>
                  <dl className={styles.judges}>
                    {ext.ai.items.map((it) => (
                      <div key={it.title}>
                        <dt>{it.title}</dt>
                        <dd>{it.desc}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className={styles.sub}>{ext.ai.providers}</p>
                </div>
                <Shot img={ext.ai.img.src} alt={ext.ai.img.alt} onOpen={openShot} />
              </div>
            </section>
          )}

          {ext.checklist && (
            <section className={styles.section} aria-labelledby="checklist-heading">
              <div className="container">
                <div className={styles.head}>
                  <span className={styles.eyebrow}>{ext.checklist.eyebrow}</span>
                  <h2 id="checklist-heading" className={styles.h2}>
                    {ext.checklist.heading}
                  </h2>
                  <p className={styles.headSub}>{ext.checklist.intro}</p>
                </div>
                <ol className={styles.checklist}>
                  {ext.checklist.items.map((it) => (
                    <li key={it.title}>
                      <b>{it.title}</b>
                      <span>
                        {it.desc} <em>{it.ref}</em>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className={styles.note}>{ext.checklist.note}</p>
              </div>
            </section>
          )}

          {page.related && (
            <section className={styles.section} aria-labelledby="related-heading">
              <div className="container">
                <div className={styles.head}>
                  <span className={styles.eyebrow}>{copy.relatedEyebrow}</span>
                  <h2 id="related-heading" className={styles.h2}>
                    {page.related.heading}
                  </h2>
                </div>
                <div className={styles.linkCard}>
                  <ul>
                    {page.related.links.map((l) => (
                      <li key={l.href}>
                        <Link to={l.href}>
                          {l.label}
                          <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          <FAQ heading={page.faqHeading} list={page.faq} />
        </main>

        <dialog
          ref={dialogRef}
          className={styles.lightbox}
          aria-label={open?.alt}
          onClick={(e) => e.target === dialogRef.current && closeShot()}
          onClose={() => setOpen(null)}
        >
          <button type="button" className={styles.close} onClick={closeShot}>
            <X size={22} strokeWidth={2.5} aria-hidden="true" />
            <span className={styles.srOnly}>{copy.close}</span>
          </button>
          {open && <img src={open.src} alt={open.alt} />}
        </dialog>
      </Layout>
    </>
  );
};

export default ExtensionPage;
