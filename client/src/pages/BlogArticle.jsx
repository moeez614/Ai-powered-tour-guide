
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  MapPin,
  CalendarDays,
  BookOpen,
  ExternalLink,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { articles } from "../data/blogs";

function BlogArticle({ slug: suppliedSlug }) {
  const { slug: routeSlug } = useParams();
  const slug = suppliedSlug || routeSlug;

  const article = useMemo(
    () => articles.find((item) => item.slug === slug),
    [slug]
  );

  const relatedArticles = useMemo(() => {
    if (!article?.related) return [];

    return article.related
      .map((relatedSlug) =>
        articles.find((item) => item.slug === relatedSlug)
      )
      .filter(Boolean)
      .slice(0, 3);
  }, [article]);

  if (!article) {
    return (
      <>
        <Navbar />
        <main className="article-not-found">
          <span>404 — ARTICLE NOT FOUND</span>
          <h1>This page isn't here.</h1>
          <p>The article may have moved or the link may be incorrect.</p>
          <Link to="/blogs" className="article-back-link">
            <ArrowLeft size={16} />
            Back to stories
          </Link>
        </main>
        <Footer />
        <style>{styles}</style>
      </>
    );
  }

  const {
    title,
    subtitle,
    category,
    location,
    heroImage,
    author,
    datePublished,
    dateUpdated,
    readTime,
    description,
    infobox,
    quickFacts = [],
    sections = [],
    references = [],
  } = article;

  const makeId = (heading) =>
    heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <div className="article-page">
      <Navbar />

      <main>
        <div className="article-topbar">
          <Link to="/blogs" className="article-back-link">
            <ArrowLeft size={16} strokeWidth={1.8} />
            All stories
          </Link>

          <span className="article-topbar-label">NOCK JOURNAL</span>
        </div>

        <header className="article-header">
          <div className="article-heading-content">
            <span className="article-category">{category}</span>

            <h1>{title}</h1>

            {subtitle && <p className="article-subtitle">{subtitle}</p>}

            <div className="article-meta">
              {author && (
                <span className="article-author">{author}</span>
              )}

              {location && (
                <span>
                  <MapPin size={14} />
                  {location}
                </span>
              )}

              {readTime && (
                <span>
                  <Clock3 size={14} />
                  {readTime}
                </span>
              )}
            </div>

            <div className="article-dates">
              {datePublished && (
                <span>
                  <CalendarDays size={14} />
                  Published {datePublished}
                </span>
              )}

              {dateUpdated && (
                <span>Updated {dateUpdated}</span>
              )}
            </div>
          </div>
        </header>

        {heroImage?.src && (
          <figure className="article-hero">
            <img
              src={heroImage.src}
              alt={heroImage.alt || title}
              fetchPriority="high"
            />
            {heroImage.caption && (
              <figcaption>{heroImage.caption}</figcaption>
            )}
          </figure>
        )}

        <div className="article-layout">
          <aside className="article-sidebar">
            <div className="article-sidebar-inner">
              <span className="article-sidebar-title">
                IN THIS ARTICLE
              </span>

              <nav aria-label="Article contents">
                {sections.map((section) => (
                  <a
                    href={`#${makeId(section.heading)}`}
                    key={section.heading}
                  >
                    {section.heading}
                  </a>
                ))}

                {references.length > 0 && (
                  <a href="#article-references">References</a>
                )}
              </nav>
            </div>
          </aside>

          <article className="article-content">
            {description && (
              <p className="article-introduction">{description}</p>
            )}

            {quickFacts.length > 0 && (
              <section className="article-facts">
                <div className="article-section-kicker">
                  <BookOpen size={15} />
                  AT A GLANCE
                </div>

                <div className="article-facts-grid">
                  {quickFacts.map((fact) => (
                    <div className="article-fact" key={fact.label}>
                      <span>{fact.label}</span>
                      <strong>{fact.value}</strong>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {sections.map((section) => (
              <section
                className="article-section"
                id={makeId(section.heading)}
                key={section.heading}
              >
                <h2>{section.heading}</h2>

                {section.paragraphs?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.image?.src && (
                  <figure className="article-inline-image">
                    <img
                      src={section.image.src}
                      alt={section.image.alt || section.heading}
                      loading="lazy"
                    />
                    {section.image.caption && (
                      <figcaption>{section.image.caption}</figcaption>
                    )}
                  </figure>
                )}

                {section.facts?.length > 0 && (
                  <div className="article-section-facts">
                    {section.facts.map((fact) => (
                      <div key={fact.label}>
                        <span>{fact.label}</span>
                        <strong>{fact.value}</strong>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {references.length > 0 && (
              <section
                className="article-references"
                id="article-references"
              >
                <span className="article-section-kicker">
                  FURTHER READING
                </span>

                <h2>References and sources</h2>

                <ul>
                  {references.map((reference) => (
                    <li key={reference.url}>
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {reference.text}
                        <ExternalLink size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          {infobox && Object.keys(infobox).length > 0 && (
            <aside className="article-infobox">
              <div className="article-infobox-heading">
                <span>QUICK INFORMATION</span>
                <h3>{title}</h3>
              </div>

              <dl>
                {Object.entries(infobox).map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>

        {relatedArticles.length > 0 && (
          <section className="article-related">
            <div className="article-related-heading">
              <div>
                <span className="article-section-kicker">
                  KEEP EXPLORING
                </span>
                <h2>Related stories</h2>
              </div>

              <Link to="/blogs">
                View all stories <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="article-related-grid">
              {relatedArticles.map((related) => (
                <Link
                  to={`/blogs/${related.slug}`}
                  className="article-related-card"
                  key={related.slug}
                >
                  {related.heroImage?.src && (
                    <img
                      src={related.heroImage.src}
                      alt={related.heroImage.alt || related.title}
                      loading="lazy"
                    />
                  )}

                  <div>
                    <span>{related.category}</span>
                    <h3>{related.title}</h3>
                    <p>{related.description}</p>
                    <span className="article-related-read">
                      Read story <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <style>{styles}</style>
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.article-page {
  --article-paper: #fbfaf7;
  --article-ink: #252a25;
  --article-muted: #777c73;
  --article-line: #e8e7e0;
  --article-green: #455d49;
  background: var(--article-paper);
  color: var(--article-ink);
  font-family: 'Manrope', sans-serif;
}

.article-page *,
.article-page *::before,
.article-page *::after {
  box-sizing: border-box;
}

.article-page a {
  color: inherit;
  text-decoration: none;
}

.article-topbar {
  max-width: 1240px;
  margin: 0 auto;
  padding: 27px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--article-line);
}

.article-back-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--article-muted);
  font-size: 13px;
  font-weight: 600;
  transition: color .2s ease;
}

.article-back-link:hover {
  color: var(--article-green);
}

.article-topbar-label,
.article-section-kicker,
.article-sidebar-title {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .15em;
  color: var(--article-muted);
}

.article-header {
  padding: 82px 24px 55px;
  text-align: center;
}

.article-heading-content {
  max-width: 850px;
  margin: 0 auto;
}

.article-category {
  display: inline-block;
  margin-bottom: 23px;
  color: var(--article-green);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.article-header h1 {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.12;
  letter-spacing: -.055em;
  font-weight: 600;
}

.article-subtitle {
  max-width: 620px;
  margin: 22px auto 0;
  color: var(--article-muted);
  font-size: 17px;
  line-height: 1.8;
}

.article-meta,
.article-dates {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 22px;
  color: var(--article-muted);
  font-size: 12px;
}

.article-meta {
  margin-top: 31px;
}

.article-meta span,
.article-dates span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.article-author {
  color: var(--article-ink);
  font-weight: 700;
}

.article-dates {
  margin-top: 15px;
  font-size: 11px;
}

.article-hero {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 32px;
}

.article-hero img {
  display: block;
  width: 100%;
  height: clamp(280px, 48vw, 590px);
  object-fit: cover;
  border-radius: 3px;
}

.article-hero figcaption,
.article-inline-image figcaption {
  margin-top: 11px;
  color: var(--article-muted);
  font-size: 11px;
  line-height: 1.6;
}

.article-layout {
  max-width: 1240px;
  margin: 82px auto 110px;
  padding: 0 32px;
  display: grid;
  grid-template-columns: 175px minmax(0, 650px) 235px;
  align-items: start;
  gap: 48px;
}

.article-sidebar,
.article-infobox {
  position: sticky;
  top: 105px;
}

.article-sidebar-inner {
  border-top: 1px solid var(--article-line);
  padding-top: 17px;
}

.article-sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 21px;
}

.article-sidebar nav a {
  color: var(--article-muted);
  font-size: 12px;
  line-height: 1.55;
  transition: color .2s ease;
}

.article-sidebar nav a:hover {
  color: var(--article-green);
}

.article-content {
  min-width: 0;
}

.article-introduction {
  margin: 0 0 45px;
  color: #454b44;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 20px;
  line-height: 1.85;
  font-weight: 500;
}

.article-facts {
  margin-bottom: 60px;
  padding: 25px;
  background: #f2f1eb;
  border-radius: 3px;
}

.article-section-kicker {
  display: flex;
  align-items: center;
  gap: 9px;
}

.article-facts-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px 30px;
  margin-top: 24px;
}

.article-fact {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.article-fact span,
.article-section-facts span {
  color: var(--article-muted);
  font-size: 11px;
}

.article-fact strong,
.article-section-facts strong {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.6;
}

.article-section {
  scroll-margin-top: 110px;
  margin-bottom: 55px;
}

.article-section h2,
.article-references h2 {
  margin: 0 0 20px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 27px;
  line-height: 1.3;
  font-weight: 700;
  letter-spacing: -.035em;
}

.article-section p {
  margin: 0 0 19px;
  color: #555b53;
  font-size: 14px;
  line-height: 2;
}

.article-inline-image {
  margin: 30px 0;
}

.article-inline-image img {
  display: block;
  width: 100%;
  max-height: 390px;
  object-fit: cover;
  border-radius: 3px;
}

.article-section-facts {
  display: grid;
  gap: 14px;
  padding: 20px;
  background: #f2f1eb;
  border-radius: 3px;
}

.article-section-facts div {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.article-infobox {
  border: 1px solid var(--article-line);
  background: #fffefa;
  border-radius: 3px;
  overflow: hidden;
}

.article-infobox-heading {
  padding: 21px;
  background: #f2f1eb;
}

.article-infobox-heading span {
  color: var(--article-muted);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .14em;
}

.article-infobox-heading h3 {
  margin: 10px 0 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 17px;
  line-height: 1.4;
}

.article-infobox dl {
  margin: 0;
  padding: 7px 20px;
}

.article-infobox dl div {
  padding: 14px 0;
  border-bottom: 1px solid var(--article-line);
}

.article-infobox dl div:last-child {
  border-bottom: 0;
}

.article-infobox dt {
  margin-bottom: 5px;
  color: var(--article-muted);
  font-size: 10px;
}

.article-infobox dd {
  margin: 0;
  color: var(--article-ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.6;
}

.article-references {
  scroll-margin-top: 110px;
  margin-top: 70px;
  padding-top: 30px;
  border-top: 1px solid var(--article-line);
}

.article-references h2 {
  margin-top: 14px;
  font-size: 23px;
}

.article-references ul {
  padding: 0;
  margin: 20px 0 0;
  list-style: none;
}

.article-references li {
  padding: 13px 0;
  border-bottom: 1px solid var(--article-line);
}

.article-references a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  color: var(--article-green);
  font-size: 12px;
  font-weight: 600;
}

.article-related {
  max-width: 1240px;
  margin: 0 auto;
  padding: 65px 32px 100px;
  border-top: 1px solid var(--article-line);
}

.article-related-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.article-related-heading h2 {
  margin: 12px 0 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 30px;
  letter-spacing: -.04em;
}

.article-related-heading > a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--article-green);
  font-size: 12px;
  font-weight: 700;
}

.article-related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.article-related-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--article-line);
  background: #fffefa;
  transition: transform .2s ease, border-color .2s ease;
}

.article-related-card:hover {
  transform: translateY(-4px);
  border-color: #c9cfc4;
}

.article-related-card > img {
  width: 100%;
  height: 190px;
  object-fit: cover;
}

.article-related-card > div {
  padding: 20px;
}

.article-related-card > div > span:first-child {
  color: var(--article-green);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.article-related-card h3 {
  margin: 11px 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 17px;
  line-height: 1.45;
}

.article-related-card p {
  color: var(--article-muted);
  font-size: 12px;
  line-height: 1.7;
}

.article-related-read {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  color: var(--article-green);
  font-size: 11px;
  font-weight: 800;
}

.article-not-found {
  min-height: 65vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.article-not-found > span {
  color: var(--article-green);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .15em;
}

.article-not-found h1 {
  margin: 18px 0 10px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: clamp(32px, 5vw, 48px);
}

.article-not-found p {
  color: var(--article-muted);
  font-size: 14px;
}

.article-not-found .article-back-link {
  margin-top: 20px;
}

.article-page a:focus-visible {
  outline: 2px solid var(--article-green);
  outline-offset: 4px;
}

@media (max-width: 1050px) {
  .article-layout {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 35px;
  }

  .article-infobox {
    position: static;
    grid-column: 2;
    grid-row: 2;
  }
}

@media (max-width: 700px) {
  .article-topbar {
    padding: 20px;
  }

  .article-header {
    padding: 58px 22px 38px;
  }

  .article-subtitle {
    font-size: 15px;
  }

  .article-hero {
    padding: 0 16px;
  }

  .article-hero img {
    height: 290px;
  }

  .article-layout {
    display: flex;
    flex-direction: column;
    gap: 35px;
    margin: 55px auto 70px;
    padding: 0 21px;
  }

  .article-sidebar {
    position: static;
    width: 100%;
  }

  .article-sidebar nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 10px 18px;
  }

  .article-infobox {
    width: 100%;
  }

  .article-introduction {
    font-size: 17px;
  }

  .article-facts-grid {
    grid-template-columns: 1fr;
    gap: 19px;
  }

  .article-related {
    padding: 50px 21px 70px;
  }

  .article-related-grid {
    grid-template-columns: 1fr;
  }

  .article-related-card > img {
    height: 220px;
  }

  .article-related-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .article-page *,
  .article-page *::before,
  .article-page *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
`;

export default BlogArticle;
