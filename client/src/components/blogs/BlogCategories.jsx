import {
  Compass,
  Mountain,
  Landmark,
  Utensils,
  Globe2,
  Leaf,
} from "lucide-react";

const defaultCategories = [
  { name: "All", icon: Globe2 },
  { name: "Destinations", icon: Compass },
  { name: "History", icon: Landmark },
  { name: "Nature", icon: Mountain },
  { name: "Culture", icon: Leaf },
  { name: "Food", icon: Utensils },
];
function BlogCategories({
  categories = defaultCategories,
  activeCategory = "All",
  onCategoryChange = () => { },
  articleCounts = {},
}) {
  return (
    <section className="blog-categories">
      <div className="blog-categories__heading">
        <span className="blog-categories__eyebrow">
          BROWSE THE JOURNAL
        </span>
        <h2>Explore by category</h2>
        <p>Find stories, places and ideas worth discovering.</p>
      </div>

      <div className="blog-categories__list" aria-label="Blog categories">
        {categories.map((category) => {
          const isActive = activeCategory === category.name;
          const Icon = category.icon;

          return (
            <button
              key={category.name}
              type="button"
              className={`blog-category ${isActive ? "blog-category--active" : ""
                }`}
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category.name)}
            >
              <Icon size={16} strokeWidth={1.8} />
              <span>{category.name}</span>

              {articleCounts[category.name] !== undefined && (
                <span className="blog-category__count">
                  {articleCounts[category.name]}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <style>{`
        .blog-categories {
          width: 100%;
          margin: 48px 0 32px;
          font-family: "Manrope", sans-serif;
        }

        .blog-categories,
        .blog-categories * {
          box-sizing: border-box;
        }

        .blog-categories__heading {
          margin-bottom: 22px;
        }

        .blog-categories__eyebrow {
          display: block;
          margin-bottom: 10px;
          color: #718071;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .blog-categories__heading h2 {
          margin: 0;
          color: #252b25;
          font-family: "Plus Jakarta Sans", sans-serif;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          letter-spacing: -1px;
        }

        .blog-categories__heading p {
          margin: 8px 0 0;
          color: #777d75;
          font-size: 14px;
          line-height: 1.6;
        }

        .blog-categories__list {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          width: 100%;
        }

        .blog-category {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 42px;
          padding: 0 17px;
          border: 1px solid #e4e7e0;
          border-radius: 6px;
          background: #ffffff;
          color: #50594f;
          font-family: "Manrope", sans-serif;
          font-size: 13px;
          font-weight: 650;
          line-height: 1;
          cursor: pointer;
          transition:
            background-color 180ms ease,
            color 180ms ease,
            border-color 180ms ease;
        }

        .blog-category:hover {
          border-color: #455d49;
          background: #f3f5f1;
          color: #304735;
        }

        .blog-category--active {
          border-color: #455d49;
          background: #455d49;
          color: #ffffff;
        }

        .blog-category--active:hover {
          border-color: #354b39;
          background: #354b39;
          color: #ffffff;
        }

        .blog-category__count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 19px;
          height: 19px;
          padding: 0 5px;
          border-radius: 3px;
          background: #f0f1ed;
          color: #596257;
          font-size: 10px;
          font-weight: 800;
        }

        .blog-category--active .blog-category__count {
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
        }

        .blog-category:focus-visible {
          outline: 3px solid #a9b9a7;
          outline-offset: 3px;
        }

        @media (max-width: 600px) {
          .blog-categories {
            margin: 34px 0 26px;
          }

          .blog-categories__list {
            gap: 8px;
          }

          .blog-category {
            min-height: 39px;
            padding: 0 13px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blog-category {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default BlogCategories;
