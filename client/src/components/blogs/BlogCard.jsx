
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import "./BlogCard.css";

function BlogCard({ article }) {
  if (!article) return null;

  const {
    slug,
    id,
    title,
    category,
    location,
    summary,
    description,
    image,
    imageAlt,
    readTime,
  } = article;

  const articleUrl = slug
    ? `/blogs/${slug}`
    : `/blogs/${id}`;

  return (
    <article className="nock-blog-card">
      <a
        className="nock-blog-card__image-link"
        href={articleUrl}
        aria-label={`Read ${title}`}
      >
        <div className="nock-blog-card__image">
          <img
            src={image}
            alt={imageAlt || title}
            loading="lazy"
          />
        </div>
      </a>

      <div className="nock-blog-card__content">
        <div className="nock-blog-card__meta">
          {category && (
            <span className="nock-blog-card__category">
              {category}
            </span>
          )}

          {location && (
            <span className="nock-blog-card__location">
              <MapPin size={13} strokeWidth={1.7} />
              {location}
            </span>
          )}
        </div>

        <h3 className="nock-blog-card__title">
          <a href={articleUrl}>{title}</a>
        </h3>

        <p className="nock-blog-card__description">
          {summary || description}
        </p>

        <div className="nock-blog-card__footer">
          <span className="nock-blog-card__reading-time">
            <Clock3 size={13} strokeWidth={1.7} />
            {readTime || "Article"}
          </span>

          <a
            className="nock-blog-card__read-link"
            href={articleUrl}
            aria-label={`Read ${title}`}
          >
            Read article
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
