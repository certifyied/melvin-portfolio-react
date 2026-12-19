
import { useState, type FormEvent } from "react";
import { useReveal } from "../hooks";

const topics = [
  "Business Strategy",
  "Startup Investment",
  "Founder Mentoring",
  "Career Advisory",
  "Speaking Engagement",
  "Other Opportunities",
];

const avatarMessages: Record<string, string> = {
  "Business Strategy":
    "Have a business vision? Let's build a strategy together.",

  "Startup Investment":
    "Have an exciting startup idea? Tell me more!",

  "Founder Mentoring":
    "Let's navigate your entrepreneurial journey together.",

  "Career Advisory":
    "Ready to take the next step in your career?",

  "Speaking Engagement":
    "Let's inspire minds and create meaningful impact.",

  "Other Opportunities":
    "Great opportunities begin with a conversation.",
};

export default function Contact() {
  const ref = useReveal<HTMLElement>();

  const [selectedTopic, setSelectedTopic] = useState(
    "Business Strategy"
  );

  const [avatarMessage, setAvatarMessage] = useState(
    "Hey, I'm Melvin! What's your next big idea?"
  );

  const [note, setNote] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setNote(
      "This form is not connected yet. Your message has not been sent."
    );
  };

  return (
    <section
      id="contact"
      className="contact-section avatar-contact rv"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-orbit orbit-one" aria-hidden="true" />
      <div className="contact-orbit orbit-two" aria-hidden="true" />

      {/* Section introduction */}
      <div className="contact-top">
        <div className="contact-availability">
          <span className="availability-dot" />
          OPEN TO COLLABORATIONS
        </div>

        <span className="contact-index">
          06 / CONNECT
        </span>
      </div>

      <div className="contact-heading">
        <span className="contact-eyebrow">
          YOUR NEXT MOVE STARTS HERE
        </span>

        <h2>
          Great things begin
          <br />
          with a <em>conversation.</em>
        </h2>

        <p>
          Have a vision, an opportunity, or an idea worth
          exploring? Let's turn that conversation into
          something meaningful.
        </p>
      </div>

      <div className="contact-layout">

        {/* Interactive Melvin avatar */}
        <div className="contact-avatar-panel">

          <div className="avatar-stage">

            {/* Background effects */}
            <div className="avatar-halo" aria-hidden="true" />

            <div
              className="avatar-ring avatar-ring-one"
              aria-hidden="true"
            />

            <div
              className="avatar-ring avatar-ring-two"
              aria-hidden="true"
            />

            <div
              className="avatar-ring avatar-ring-three"
              aria-hidden="true"
            />

            {/* Dynamic speech bubble */}
            <div
              key={avatarMessage}
              className="avatar-speech"
              aria-live="polite"
            >
              <div className="avatar-speech-header">
                <span className="avatar-online-dot" />
                MELVIN
              </div>

              <p>{avatarMessage}</p>
            </div>

            {/* Full-body avatar image */}
            <img
              src="/public/melvin-avatar.png" 
              alt="Illustrated full-body avatar of Melvin Thambi"
              className="melvin-avatar"
              loading="lazy"
              draggable={false}
            />

            <div
              className="avatar-ground-shadow"
              aria-hidden="true"
            />

            {/* Floating decorative elements */}
            <span
              className="avatar-spark spark-one"
              aria-hidden="true"
            >
              ✦
            </span>

            <span
              className="avatar-spark spark-two"
              aria-hidden="true"
            >
              ✧
            </span>

            <span
              className="avatar-spark spark-three"
              aria-hidden="true"
            >
              +
            </span>

          </div>

          {/* Melvin's name and designation */}
          <div className="avatar-nameplate">
            <div>
              <span className="avatar-name">
                Melvin Thambi
              </span>

              <span className="avatar-role">
                Founder · Investor · Speaker
              </span>
            </div>

            <span className="avatar-nameplate-arrow">
              ↗
            </span>
          </div>

          {/* Personal message */}
          <div className="avatar-personal-message">
            <h3>
              Ideas create possibilities.
              <br />
              <em>People create impact.</em>
            </h3>

            <p>
              Whether you're building a business, exploring
              an investment opportunity, navigating your
              career, or looking for a meaningful
              collaboration, I'd love to hear from you.
            </p>
          </div>

        </div>

        {/* Interactive form */}
        <form
          className="premium-contact-form"
          onSubmit={submit}
        >

          <div className="contact-form-step">
            <span>01</span>
            <h4>What brings you here?</h4>
          </div>

          <div
            className="contact-topics"
            role="group"
            aria-label="Enquiry category"
          >
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={selectedTopic === topic}
                className={`contact-topic ${
                  selectedTopic === topic
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedTopic(topic);
                  setAvatarMessage(avatarMessages[topic]);
                  setNote("");
                }}
              >
                {topic}

                {selectedTopic === topic && (
                  <span>✓</span>
                )}
              </button>
            ))}
          </div>

          <input
            type="hidden"
            name="topic"
            value={selectedTopic}
          />

          <div className="contact-form-step">
            <span>02</span>
            <h4>Tell me about yourself.</h4>
          </div>

          <div className="contact-input-row">

            <div className="contact-field">
              <label htmlFor="contact-name">
                Your name
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">
                Email address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

          </div>

          <div className="contact-field">
            <label htmlFor="contact-company">
              Company / Organisation (Optional)
            </label>

            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your organisation"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">
              Your vision
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Tell me what you have in mind..."
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
          >
            <span>Start the conversation</span>

            <span className="contact-submit-arrow">
              ↗
            </span>
          </button>

          {note && (
            <p className="contact-status" role="status">
              {note}
            </p>
          )}

          <p className="contact-form-footer">
            Every meaningful collaboration starts with
            a simple hello.
          </p>

        </form>

      </div>

      <div className="contact-bottom">
        <span>THINK BIGGER.</span>
        <span>BUILD BETTER.</span>
        <span>LEAD FORWARD.</span>
      </div>

    </section>
  );
}
