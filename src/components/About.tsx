
import Photo from "./Photo";
import { useReveal } from "../hooks";

const journey = [
  {
    number: "01",
    title: "The Beginning",
    description:
      "Every meaningful journey starts with curiosity. A desire to explore ideas, challenge limitations, and imagine what could be built.",
    keyword: "Curiosity",
  },
  {
    number: "02",
    title: "Taking the First Step",
    description:
      "An idea only becomes meaningful when action follows. Entrepreneurship is about taking initiative, embracing responsibility, and turning possibilities into reality.",
    keyword: "Initiative",
  },
  {
    number: "03",
    title: "Learning Through Challenges",
    description:
      "Not every decision comes with certainty. Challenges teach patience, adaptability, resilience, and the importance of continuing forward.",
    keyword: "Resilience",
  },
  {
    number: "04",
    title: "The Art of Building",
    description:
      "Building something meaningful takes more than ambition. It requires consistency, creative thinking, leadership, and a willingness to keep learning.",
    keyword: "Growth",
  },
  {
    number: "05",
    title: "Looking Ahead",
    description:
      "The vision is to build meaningful businesses, create opportunities, empower people, and make a positive difference through what comes next.",
    keyword: "Vision",
  },
];

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" className="about-section rv" ref={ref}>
      {/* INTRODUCTION */}
      <div className="about-intro">
        <div className="about-visual">
          <div className="about-image-frame">
            <Photo>
              <span className="tag t1">Entrepreneur</span>
              <span className="tag t2">Investor</span>
              <span className="tag t3">Speaker</span>
            </Photo>
          </div>

          <span className="about-image-caption">
            MELVIN THAMBI — THE PERSON BEHIND THE VISION
          </span>

          <span className="about-decoration">M.</span>
        </div>

        <div className="about-content">
          <span className="section-eyebrow">
            01 / THE JOURNEY
          </span>

          <h2>
            More Than Business.
            <br />
            A Commitment to
            <br />
            <em>Create Impact.</em>
          </h2>

          <div className="about-copy">
            <p>
              I'm Melvin Thambi — an entrepreneur driven by
              ideas, ambition, and the belief that meaningful
              things can be built through action.
            </p>

            <p>
              For me, entrepreneurship is more than starting
              businesses. It's about recognising opportunities,
              turning possibilities into reality, learning through
              challenges, and creating something that delivers
              value beyond yourself.
            </p>

            <p>
              My journey is an ongoing process of exploring ideas,
              taking responsibility, making decisions, and
              constantly evolving.
            </p>
          </div>

          <div className="about-principles">
            <div>
              <span>01</span>
              <b>Think with vision</b>
            </div>
            <div>
              <span>02</span>
              <b>Build with purpose</b>
            </div>
            <div>
              <span>03</span>
              <b>Lead with intention</b>
            </div>
          </div>

          <a className="btn or" href="#contact">
            Let's Connect <span>↗</span>
          </a>
        </div>
      </div>

      {/* PERSONAL PHILOSOPHY */}
      <div className="about-quote">
        <span className="section-eyebrow">
          A PERSONAL PHILOSOPHY
        </span>

        <h3>
          Think Bigger.
          <em> Build Better.</em>
          <br />
          Lead Forward.
        </h3>

        <p>
          Success isn't just about what you achieve.
          It's also about what you create, who you empower,
          and the value you leave behind.
        </p>
      </div>

      {/* ENTREPRENEURIAL JOURNEY */}
      <div className="about-journey">
        <div className="about-journey-heading">
          <div>
            <span className="section-eyebrow">
              02 / THE PROCESS
            </span>

            <h3>
              Every Journey
              <br />
              Has a <em>Story.</em>
            </h3>
          </div>

          <p>
            Entrepreneurship is not a straight line.
            It's a continuous journey of ideas, decisions,
            lessons, and growth.
          </p>
        </div>

        <div className="journey-grid">
          {journey.map((item) => (
            <article className="journey-card" key={item.number}>
              <div className="journey-card-top">
                <span className="journey-number">
                  {item.number}
                </span>

                <span className="journey-keyword">
                  {item.keyword}
                </span>
              </div>

              <div className="journey-card-bottom">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span className="journey-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CLOSING STATEMENT */}
      <div className="about-closing">
        <span className="section-eyebrow">
          03 / WHAT'S NEXT
        </span>

        <h3>
          The Journey Is Still
          <br />
          <em>Being Written.</em>
        </h3>

        <p>
          The ambition is to keep building, keep learning,
          and keep creating opportunities. Because the
          best ideas are often the ones we haven't explored yet.
        </p>

        <a href="#projects" className="about-explore-link">
          Explore My Ventures <span>↗</span>
        </a>
      </div>
    </section>
  );
}
