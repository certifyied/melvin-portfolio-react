
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const articles = [
  {
    slug: "mindset-behind-building",
    category: "ENTREPRENEURSHIP",
    title: "The Mindset Behind Building Something Meaningful",
    excerpt:
      "A perspective on ideas, taking initiative, and creating something that delivers real value.",
    date: "DECEMBER 2026",
    readTime: "6 MIN READ",
    coverImage: "/images/blog/mindset.jpg",
    coverAlt: "Entrepreneurial workspace representing ideas and creativity",
    paragraphs: [
      "Every meaningful journey begins with an idea. But an idea alone is never enough. What matters is the willingness to take that first step and turn a thought into something real.",
      "Building something meaningful requires patience, consistency, and the ability to learn along the way. Not every decision will be perfect, and not every attempt will produce the result you expect.",
      "The important thing is to keep moving forward, understand what works, learn from what doesn't, and continue improving.",
      "For me, entrepreneurship is about thinking beyond the immediate result and creating something that can deliver genuine value over time.",
    ],
  },
  {
    slug: "from-idea-to-brand",
    category: "BUSINESS",
    title: "From an Idea to a Brand",
    excerpt:
      "Why building a brand takes more than just a good idea.",
    date: "DECEMBER 2026",
    readTime: "4 MIN READ",
    coverImage: "/images/blog/brand.jpg",
    coverAlt: "Brand identity and creative design workspace",
    paragraphs: [
      "An idea can be the starting point, but a brand is built through the experience people associate with it.",
      "A strong brand needs clarity. It should communicate what it stands for, who it serves, and why it matters.",
      "Consistency in presentation, communication, and quality helps turn an idea into something people can recognise and trust.",
      "The journey from idea to brand is continuous. Every interaction is an opportunity to build a stronger identity.",
    ],
  },
  {
    slug: "think-bigger-start-smaller",
    category: "LEADERSHIP",
    title: "Think Bigger. Start Smaller.",
    excerpt:
      "The importance of starting with what you have and improving along the way.",
    date: "DECEMBER 2026",
    readTime: "5 MIN READ",
    coverImage: "/images/blog/think-bigger.jpg",
    coverAlt: "Minimal workspace representing planning and progress",
    paragraphs: [
      "Big ambitions can feel overwhelming when you look at the entire journey at once.",
      "Instead of waiting for the perfect moment, start with the resources and opportunities available today.",
      "Small steps create momentum. Each improvement gives you more experience, confidence, and clarity about what comes next.",
      "Think about the bigger vision, but focus your energy on the next meaningful step.",
    ],
  },
];

export default function BlogArticle() {
  const { slug } = useParams();
  const [progress, setProgress] = useState(0);

  const article = articles.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const currentProgress =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;

      setProgress(Math.min(100, Math.max(0, currentProgress)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [slug]);

  if (!article) {
    return (
      <main className="blog-not-found">
        <h1>Article not found.</h1>
        <Link to="/#blogs">← Back to Blogs</Link>
      </main>
    );
  }

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <main className="blog-article-page">
      {/* Reading progress */}
      <div
        className="article-progress-track"
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="article-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav className="article-nav">
        <Link to="/#blogs" className="article-back">
          <span>←</span> BACK TO BLOGS
        </Link>

        <Link to="/" className="article-brand">
          MELVIN <em>THAMBI.</em>
        </Link>
      </nav>

      <article className="article-container">
        {/* Article heading */}
        <header className="article-header">
          <span className="article-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="article-excerpt">
            {article.excerpt}
          </p>

          <div className="article-meta">
            <span>{article.date}</span>
            <span>{article.readTime}</span>
            <span>BY MELVIN THAMBI</span>
          </div>
        </header>

        {/* Featured cover image */}
        <figure className="article-cover">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
          />
          <figcaption>
            <span>{article.category}</span>
            <span>INSIGHTS BY MELVIN THAMBI</span>
          </figcaption>
        </figure>

        {/* Author profile */}
        <div className="article-author">
          <div className="author-avatar">MT</div>

          <div className="author-details">
            <span>WRITTEN BY</span>
            <strong>Melvin Thambi</strong>
            <p>Entrepreneur · Founder · Visionary</p>
          </div>
        </div>

        <div className="article-divider" />

        {/* Article content */}
        <div className="article-body">
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* End of article */}
        <div className="article-end">
          <span>END OF ARTICLE</span>
          <div />
          <Link to="/#blogs">Explore more articles ↗</Link>
        </div>

        {/* Related articles */}
        <section className="related-articles">
          <div className="related-heading">
            <div>
              <span>KEEP EXPLORING</span>
              <h2>Related <em>Insights</em></h2>
            </div>
            <Link to="/#blogs">VIEW ALL ↗</Link>
          </div>

          <div className="related-grid">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                to={`/blog/${related.slug}`}
                className="related-card"
              >
                <span>{related.category}</span>
                <h3>{related.title}</h3>
                <p>{related.excerpt}</p>
                <div className="related-card-bottom">
                  <span>{related.readTime}</span>
                  <span>↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <footer className="article-footer">
        © 2026 MELVIN THAMBI. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}
