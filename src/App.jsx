import { lazy, Suspense, useEffect } from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import StagingLogin from "../src/components/StagingLogin/StagingLogin.jsx";
import CookieConsent from "./components/CookieConsent/CookieConsent.jsx";
import PromoBar from "./components/PromoBar/PromoBar.jsx";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton.jsx";
import Home from "./pages/Home/Home.jsx";
import servicePages from "./data/servicePagesData.js";
import extensions from "./data/extensionsData.js";
import tools from "./data/toolsData.js";

const NotFound = lazy(() => import("./pages/NotFound/NotFound.jsx"));
const AboutUs = lazy(() => import("./pages/AboutUs/AboutUs.jsx"));
const Pricing = lazy(() => import("./pages/Pricing/Pricing.jsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage/ServicesPage.jsx"));
const Projects = lazy(() => import("./pages/Projects/Projects.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/Legal/PrivacyPolicy.jsx"));
const ThankYou = lazy(() => import("./pages/ThankYou/ThankYou.jsx"));
const TermsOfService = lazy(() => import("./pages/Legal/TermsOfService.jsx"));
const ServicePage = lazy(() => import("./pages/ServicePage/ServicePage.jsx"));
const BlogHome = lazy(() => import("./pages/Blog/BlogHome.jsx"));
const BlogPost = lazy(() => import("./pages/Blog/BlogPost.jsx"));
const AbTestCalculator = lazy(() => import("./pages/AbTestCalculator/AbTestCalculator.jsx"));
const AbSimulator = lazy(() => import("./pages/AbSimulator/AbSimulator.jsx"));
const Tool = lazy(() => import("./pages/Tool/Tool.jsx"));
const QaChecklist = lazy(() => import("./pages/QaChecklist/QaChecklist.jsx"));
const CaseStudy = lazy(() => import("./pages/CaseStudy/CaseStudy.jsx"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage/CaseStudiesPage.jsx"));
const ExtensionPage = lazy(() => import("./pages/ExtensionPage/ExtensionPage.jsx"));
const ExtensionPrivacy = lazy(() => import("./pages/ExtensionPrivacy/ExtensionPrivacy.jsx"));
const STUDY_PAGES = [
  "rapid-radios-shopify-cro-case-study",
  "ruff-greens-shopify-cro-case-study",
  "shopify-pdp-trust-badges-ab-test",
];

const ScrollManager = () => {
  const { pathname, hash, search, state, key } = useLocation();
  const target = hash ? hash.slice(1) : state?.scrollTo;

  useEffect(() => {
    if (!target) {
      window.scrollTo({ top: 0, left: 0 });
      return;
    }

    const targetId = target;

    let settle;
    const scrollToEl = (el) => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      settle = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 700);
    };

    const existing = document.getElementById(targetId);

    if (existing) {
      scrollToEl(existing);
      return () => clearTimeout(settle);
    }

    const observer = new MutationObserver(() => {
      const el = document.getElementById(targetId);
      if (el) {
        scrollToEl(el);
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const timeout = setTimeout(() => observer.disconnect(), 5000);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
      clearTimeout(settle);
    };
  }, [pathname, target, search, key]);

  return null;
};

const App = () => (
  <StagingLogin>
    <ScrollManager />
    <ScrollToTopButton />
    <CookieConsent />
    <PromoBar />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/ab-test-calculator" element={<AbTestCalculator />} />
        <Route path="/ab-test-simulator" element={<AbSimulator />} />
        <Route path="/free-qa-checklist" element={<QaChecklist />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/blog" element={<BlogHome />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        {STUDY_PAGES.map((slug) => (
          <Route
            key={slug}
            path={`/case-studies/${slug}`}
            element={<CaseStudy key={slug} slug={slug} />}
          />
        ))}
        {Object.keys(tools).map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<Tool key={slug} slug={slug} />} />
        ))}
        {Object.keys(servicePages).map((slug) => (
          <Route
            key={slug}
            path={`/${slug}`}
            element={
              extensions[slug] ? (
                <ExtensionPage key={slug} slug={slug} />
              ) : (
                <ServicePage key={slug} slug={slug} />
              )
            }
          />
        ))}
        {Object.keys(extensions).map((slug) => (
          <Route
            key={`${slug}-privacy`}
            path={`/${slug}/privacy`}
            element={<ExtensionPrivacy key={slug} slug={slug} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </StagingLogin>
);

export default App;
