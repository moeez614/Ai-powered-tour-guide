
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Clock3,
  BookOpen,
  Compass,
  Mountain,
  Landmark,
  Utensils,
  Globe2,
  Leaf,
  X,
} from "lucide-react";
import BlogCard from "../components/blogs/BlogCard";
import BlogCategories from "../components/blogs/BlogCategories";
import { articles } from "../data/blogs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// const categories = [
//   { name: "All", icon: Globe2 },
//   { name: "Destinations", icon: Compass },
//   { name: "History", icon: Landmark },
//   { name: "Nature", icon: Mountain },
//   { name: "Culture", icon: Leaf },
//   { name: "Food", icon: Utensils },
// ];

function Blogs() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" ||
        article.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        article.title.toLowerCase().includes(searchText) ||
        article.description.toLowerCase().includes(searchText) ||
        article.location.toLowerCase().includes(searchText) ||
        article.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch && !article.featured;
    });
  }, [activeCategory, search]);

  return (
    <>
      <style>{`
        .blogs-page {
          --blog-paper: #fbfaf7;
          --blog-ink: #242820;
          --blog-muted: #77796f;
          --blog-green: #455d49;
          --blog-line: #e8e6df;
          background: var(--blog-paper);
          color: var(--blog-ink);
          min-height: 100vh;
          font-family: var(--font-body);
        }

        .blogs-page * {
          box-sizing: border-box;
        }

        .blogs-container {
          width: min(1180px, 88%);
          margin: 0 auto;
        }

        .blogs-intro {
          padding: 76px 0 45px;
          text-align: center;
        }

        .blogs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--blog-green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .blogs-eyebrow::before,
        .blogs-eyebrow::after {
          content: "";
          width: 22px;
          height: 1px;
          background: #aab29f;
        }

        .blogs-intro h1 {
       
        font-family: var(--font-heading);
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 500;
          letter-spacing: -2.8px;
          line-height: 1.1;
          margin: 0 auto;
          max-width: 850px;
        }

        .blogs-intro h1 span {
          color: var(--blog-green);
          font-style: italic;
        }

        .blogs-intro p {
          max-width: 570px;
          margin: 22px auto 0;
          color: var(--blog-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .blogs-search {
          max-width: 550px;
          height: 54px;
          margin: 32px auto 0;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 17px;
          border: 1px solid var(--blog-line);
          background: #fff;
          transition: border-color 180ms ease;
        }

        .blogs-search:focus-within {
          border-color: var(--blog-green);
        }

        .blogs-search svg {
          color: #85877d;
          flex-shrink: 0;
        }

        .blogs-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--blog-ink);
          font: inherit;
          font-size: 13px;
        }

        .blogs-search input::placeholder {
          color: #999b92;
        }

        .blogs-search button {
          border: 0;
          background: transparent;
          color: var(--blog-muted);
          cursor: pointer;
          display: flex;
        }

        .blogs-featured {
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          min-height: 410px;
          background: #f0efe9;
          margin: 28px 0 80px;
          overflow: hidden;
        }

        .blogs-featured-image {
          min-height: 410px;
          position: relative;
          overflow: hidden;
        }

        .blogs-featured-image img {
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          object-fit: cover;
          transition: transform 600ms ease;
        }

        .blogs-featured:hover .blogs-featured-image img {
          transform: scale(1.035);
        }

        .blogs-featured-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          padding: 48px 48px;
        }

        .blogs-featured-label {
          color: var(--blog-green);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .blogs-featured-content h2 {
          font-family: var(--font-heading);
          font-size: clamp(30px, 3.5vw, 43px);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -1.1px;
          margin: 0;
        }

        .blogs-featured-content p {
          margin: 18px 0 25px;
          color: #72756b;
          font-size: 13px;
          line-height: 1.9;
        }

        .blogs-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          color: #77796f;
          font-size: 11px;
        }

        .blogs-meta span {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .blogs-read-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 30px;
          padding-bottom: 7px;
          border-bottom: 1px solid var(--blog-green);
          color: var(--blog-green);
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: gap 180ms ease;
        }

        .blogs-read-link:hover {
          gap: 16px;
        }

        .blogs-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 27px;
        }

        .blogs-section-heading h2 {
          font-family: var(--font-heading);
          font-size: 36px;
          font-weight: 500;
          letter-spacing: -1px;
          margin: 0;
        }

        .blogs-section-heading p {
          margin: 8px 0 0;
          color: var(--blog-muted);
          font-size: 12px;
        }

        .blogs-count {
          color: var(--blog-muted);
          font-size: 11px;
        }

        .blogs-categories {
          display: flex;
          align-items: center;
          gap: 9px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 30px;
          scrollbar-width: none;
        }

        .blogs-categories::-webkit-scrollbar {
          display: none;
        }

        .blogs-category {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          padding: 11px 15px;
          border: 1px solid var(--blog-line);
          background: transparent;
          color: #66685f;
          font: inherit;
          font-size: 11px;
          cursor: pointer;
          transition: all 180ms ease;
        }

        .blogs-category:hover,
        .blogs-category.active {
          background: var(--blog-green);
          border-color: var(--blog-green);
          color: white;
        }

        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 38px 25px;
          padding-bottom: 90px;
        }

        .blogs-card {
          min-width: 0;
        }

        .blogs-card-image {
          display: block;
          position: relative;
          aspect-ratio: 1.42;
          overflow: hidden;
          background: #e9e8e1;
        }

        .blogs-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 500ms ease;
        }

        .blogs-card:hover .blogs-card-image img {
          transform: scale(1.045);
        }

        .blogs-card-category {
          position: absolute;
          left: 14px;
          bottom: 14px;
          background: rgba(251, 250, 247, 0.95);
          padding: 7px 10px;
          color: var(--blog-green);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .blogs-card-body {
          padding-top: 18px;
        }

        .blogs-card-location {
          color: var(--blog-muted);
          font-size: 10px;
          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        .blogs-card h3 {
          margin: 10px 0;
          font-family: var(--font-heading);
          font-size: 23px;
          font-weight: 500;
          letter-spacing: -0.4px;
          line-height: 1.35;
        }

        .blogs-card-description {
          margin: 0;
          color: var(--blog-muted);
          font-size: 12px;
          line-height: 1.85;
        }

        .blogs-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
          padding-top: 14px;
          border-top: 1px solid var(--blog-line);
        }

        .blogs-card-bottom span {
          color: var(--blog-muted);
          font-size: 10px;
        }

        .blogs-card-bottom a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--blog-green);
          font-size: 11px;
          font-weight: 600;
          text-decoration: none;
        }

        .blogs-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 65px 20px;
          border: 1px dashed var(--blog-line);
        }

        .blogs-empty h3 {
          font-family: var(--font-heading);
          font-size: 25px;
          font-weight: 500;
        }

        .blogs-empty p {
          color: var(--blog-muted);
          font-size: 13px;
        }

        .blogs-empty button {
          margin-top: 10px;
          padding: 10px 17px;
          background: var(--blog-green);
          color: white;
          border: 0;
          cursor: pointer;
        }

        .blogs-knowledge {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 35px;
          padding: 42px 45px;
          margin-bottom: 80px;
          background: #eaece5;
        }

        .blogs-knowledge h2 {
          font-family: var(--font-heading);
          font-size: 30px;
          font-weight: 500;
          margin: 0 0 9px;
        }

        .blogs-knowledge p {
          max-width: 550px;
          color: #6f746a;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .blogs-knowledge a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          padding: 14px 18px;
          background: var(--blog-green);
          color: white;
          text-decoration: none;
          font-size: 11px;
        }

        .blogs-page a:focus-visible,
        .blogs-page button:focus-visible,
        .blogs-page input:focus-visible {
          outline: 2px solid var(--blog-green);
          outline-offset: 4px;
        }

        @media (max-width: 850px) {
          .blogs-featured {
            grid-template-columns: 1fr 1fr;
          }

          .blogs-featured-content {
            padding: 30px;
          }

          .blogs-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .blogs-knowledge {
            padding: 32px;
          }
        }

        @media (max-width: 600px) {
          .blogs-container {
            width: 90%;
          }

          .blogs-intro {
            padding: 55px 0 30px;
          }

          .blogs-intro h1 {
            font-size: 43px;
            letter-spacing: -1.7px;
          }

          .blogs-intro p {
            font-size: 12px;
          }

          .blogs-search {
            height: 49px;
            margin-top: 25px;
          }

          .blogs-featured {
            display: flex;
            flex-direction: column;
            margin: 20px 0 60px;
          }

          .blogs-featured-image {
            min-height: 250px;
          }

          .blogs-featured-content {
            padding: 28px 24px 32px;
          }

          .blogs-featured-content h2 {
            font-size: 32px;
          }

          .blogs-section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 8px;
          }

          .blogs-section-heading h2 {
            font-size: 31px;
          }

          .blogs-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            padding-bottom: 60px;
          }

          .blogs-card-image {
            aspect-ratio: 1.55;
          }

          .blogs-card h3 {
            font-size: 24px;
          }

          .blogs-knowledge {
            flex-direction: column;
            align-items: flex-start;
            padding: 28px 24px;
            margin-bottom: 55px;
          }

          .blogs-knowledge h2 {
            font-size: 27px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blogs-page *,
          .blogs-page *::before,
          .blogs-page *::after {
            scroll-behavior: auto !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="blogs-page">
        <Navbar />

        <main>
          <section className="blogs-intro blogs-container">

            <h1>
              Every place has a <span>story.</span>
            </h1>

            <p>
              Explore destinations, discover histories, understand
              cultures and learn the fascinating details behind
              the places that make our world extraordinary.
            </p>

            <div className="blogs-search">
              <Search size={18} strokeWidth={1.7} />

              <input
                type="search"
                placeholder="Search places, history, culture..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search articles"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </section>

          <section className="blogs-container">
            <article className="blogs-featured">
              <div className="blogs-featured-image">
                <img
                  src={featuredArticle.image}
                  alt="Mountain landscape in northern Pakistan"
                />
              </div>

              <div className="blogs-featured-content">
                <div className="blogs-featured-label">
                  <BookOpen size={13} /> Featured knowledge
                </div>

                <h2>{featuredArticle.title}</h2>

                <p>{featuredArticle.description}</p>

                <div className="blogs-meta">
                  <span>
                    <Clock3 size={13} />
                    {featuredArticle.readTime}
                  </span>
                  <span>{featuredArticle.location}</span>
                </div>

                <a
                  className="blogs-read-link"
                  href={`/blogs/${featuredArticle.id}`}
                >
                  Explore article
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          </section>

          <section className="blogs-container">
            <div className="blogs-section-heading">
              <div>
                <h2>Explore the library</h2>
                <p>
                  Knowledge, stories and discoveries from around the world.
                </p>
              </div>

              <span className="blogs-count">
                {filteredArticles.length} articles
              </span>
            </div>
            <BlogCategories
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            <div className="blogs-grid">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))
              ) : (
                <div className="blogs-empty">
                  <h3>No articles found</h3>
                  <p>Try another search or choose a different category.</p>
                </div>
              )}
            </div>
          </section>

          <section className="blogs-container">
            <div className="blogs-knowledge">
              <div>
                <h2>Curiosity leads everywhere.</h2>
                <p>
                  NOCK is building a growing library of destination
                  knowledge, cultural stories, historical references
                  and practical travel information.
                </p>
              </div>

              <a href="/explore">
                Discover destinations
                <ArrowUpRight size={15} />
              </a>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default Blogs;
