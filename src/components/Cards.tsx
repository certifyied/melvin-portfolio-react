
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ventures } from "../data";
import { useReveal } from "../hooks";

/* =========================================
   REUSABLE SECTION BLOCK
========================================= */

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id={id}
      className={`rv ${id === "projects" ? "ventures-section" : ""}`}
      ref={ref}
    >
      <div className="head">
        <h2>{title}</h2>
      </div>

      <div className="grid">{children}</div>
    </section>
  );
}

/* =========================================
   VENTURE BOOK COMPONENT
========================================= */

function VentureBook({
  venture,
  index,
}: {
  venture: (typeof ventures)[number];
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      className={`venture-book ${isOpen ? "is-open" : ""}`}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="book-scene">
        <div className="book-pages">
          <div className="book-page-content">
            <span className="book-kicker">
              VENTURE 0{index + 1}
            </span>

            <h3>{venture.name}</h3>

            <div className="book-page-line" />

            <span className="book-role">{venture.role}</span>

            <p>{venture.text}</p>

            <span className="book-footer">
              MELVIN THAMBI · MY VENTURES
            </span>
          </div>
        </div>

        <button
          type="button"
          className="book-cover"
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Close" : "Open"} ${venture.name} venture book`}
          onClick={() => setIsOpen((previous) => !previous)}
          onMouseEnter={() => setIsOpen(true)}
        >
          <span className="book-spine" />
          <span className="book-cover-inside" />

          <span className="book-cover-content">
            <span className="book-cover-number">
              0{index + 1}
            </span>

            <span className="book-logo">
              {venture.name === "CERTIFYIED" ? (
                <>CERTIFY<span>IED.</span></>
              ) : (
                <>ZIGNATURE<br />CARDS.</>
              )}
            </span>

            <span className="book-cover-divider" />

            <span className="book-cover-label">
              A VENTURE BY MELVIN THAMBI
            </span>

            <span className="book-open-hint">
              HOVER TO EXPLORE <span>↗</span>
            </span>
          </span>
        </button>
      </div>

      <div className="book-caption">
        <span>{venture.name}</span>
        <span>FOUNDER & CEO</span>
      </div>
    </article>
  );
}

/* =========================================
   VENTURES SECTION
========================================= */

export function Ventures() {
  return (
    <Block id="projects" title={<>My <em>Ventures</em></>}>
      {ventures.map((venture, index) => (
        <div
          key={venture.name}
          className="venture-reveal"
          style={{ transitionDelay: `${index * 180}ms` }}
        >
          <VentureBook venture={venture} index={index} />
        </div>
      ))}
    </Block>
  );
}

/* =========================================
   BLOG DATA
========================================= */

const blogPosts = [
  {
    number: "01",
    slug: "mindset-behind-building",
    category: "ENTREPRENEURSHIP",
    title: "The Mindset Behind Building Something Meaningful",
    excerpt:
      "A perspective on ideas, taking initiative, and creating something that delivers real value.",
    date: "FEATURED ARTICLE",
    readTime: "6 MIN READ",
    featured: true,
  },
  {
    number: "02",
    slug: "from-idea-to-brand",
    category: "BUSINESS",
    title: "From an Idea to a Brand",
    excerpt: "Why building a brand takes more than just a good idea.",
    date: "LATEST INSIGHT",
    readTime: "4 MIN READ",
  },
  {
    number: "03",
    slug: "think-bigger-start-smaller",
    category: "LEADERSHIP",
    title: "Think Bigger. Start Smaller.",
    excerpt:
      "The importance of starting with what you have and improving along the way.",
    date: "PERSONAL NOTES",
    readTime: "5 MIN READ",
  },
];

/* =========================================
   BLOGS SECTION
========================================= */

export function Blogs() {
  return (
    <Block id="blogs" title={<>Ideas & <em>Insights</em></>}>
      <div className="blog-layout">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className={`blog-card ${post.featured ? "blog-featured" : ""}`}
          >
            <div className="blog-card-top">
              <span className="blog-number">{post.number}</span>
              <span className="blog-category">{post.category}</span>
            </div>

            <div className="blog-card-content">
              <span className="blog-date">{post.date}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>

            <div className="blog-card-bottom">
              <span>{post.readTime}</span>
              <span className="blog-arrow">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </Block>
  );
}

/* =========================================
   TESTIMONIAL DATA
   Replace these sample entries with real
   client feedback before publishing.
========================================= */

const testimonials = [
  {
    number: "01",
    quote:
      "Working with Melvin was a positive experience. His approach to ideas, communication, and execution made the process meaningful.",
    name: "Client Name",
    role: "Client / Business Owner",
  },
  {
    number: "02",
    quote:
      "I appreciate the clarity, creativity, and commitment brought into every discussion and project.",
    name: "Client Name",
    role: "Professional Associate",
  },
  {
    number: "03",
    quote:
      "A thoughtful approach to building ideas and exploring new opportunities. Looking forward to seeing what's next.",
    name: "Client Name",
    role: "Business Associate",
  },
];

/* =========================================
   TESTIMONIALS SECTION
========================================= */

export function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  const current = testimonials[active];

  const initials = current.name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Block
      id="testimonials"
      title={<>Words of <em>Appreciation</em></>}
    >
      <div className="testimonial-phone-stage">
        <div className="testimonial-phone-glow" />

        <div className="testimonial-phone">
          <span className="phone-side-button phone-side-left" />
          <span className="phone-side-button phone-side-right" />

          <div className="phone-screen">
            {/* Status bar */}
            <div className="phone-status">
              <span>9:41</span>
              <span className="phone-dynamic-island" />
              <span className="phone-status-icons">
                <span>●</span>
                <span>◖</span>
                <span>▰</span>
              </span>
            </div>

            {/* Chat header */}
            <div className="phone-chat-header">
              <div className="phone-back">‹</div>

              <div className="phone-contact-avatar">
                MT
                <span className="phone-online-dot" />
              </div>

              <div className="phone-contact-info">
                <strong>Melvin Thambi</strong>
                <span>Business conversations</span>
              </div>

              <div className="phone-header-more">•••</div>
            </div>

            {/* Chat messages */}
            <div className="phone-chat-content">
              <div className="phone-date">
                <span>MESSAGES</span>
              </div>

              <p className="phone-message-label">
                A MESSAGE OF APPRECIATION
              </p>

              <div
                className="phone-client-message"
                key={current.number}
              >
                <div className="phone-message-author">
                  <div className="phone-message-avatar">
                    {initials}
                  </div>

                  <div>
                    <strong>{current.name}</strong>
                    <span className="phone-client-role">
                      {current.role}
                    </span>
                  </div>

                  <span className="phone-stars">★★★★★</span>
                </div>

                <p>{current.quote}</p>

                <div className="phone-message-time">
                  {current.number} / 03
                </div>
              </div>

              <div className="phone-reply-message">
                <p>
                  Thank you for your kind words. I truly appreciate
                  the trust and opportunity to work together.
                </p>
                <span>Melvin · Delivered ✓✓</span>
              </div>

              <div className="phone-message-footer">
                <span className="phone-footer-line" />
                <span>END OF MESSAGE</span>
                <span className="phone-footer-line" />
              </div>
            </div>

            {/* Message input decoration */}
            <div className="phone-chat-input">
              <span className="phone-plus">+</span>
              <span className="phone-input-placeholder">
                Write a message...
              </span>
              <span className="phone-send">↑</span>
            </div>

            <div className="phone-home-indicator">
              <span />
            </div>
          </div>
        </div>

        {/* Manual testimonial controls */}
        <div className="phone-testimonial-controls">
          <span className="phone-control-label">
            {current.number} <span>/ 03</span>
          </span>

          <div className="phone-dots" aria-label="Choose testimonial">
            {testimonials.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={active === index ? "active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-pressed={active === index}
              />
            ))}
          </div>

          <span className="phone-control-caption">
            CLIENT NOTES
          </span>
        </div>
      </div>
    </Block>
  );
}
