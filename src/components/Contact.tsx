import { useState, type FormEvent } from "react";
import { useReveal } from "../hooks";
export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [note, setNote] = useState("");
  // TODO: send the form to your backend or a form service (Formspree, Resend, etc.)
  const submit = (e: FormEvent) => { e.preventDefault(); setNote("This form isn’t connected yet, so your message was not sent."); };
  return (
    <section id="contact" className="two rv" ref={ref}>
      <div><h2>Let’s <em>Talk</em></h2><p>Tell me about your project.<br />[email address]</p></div>
      <form onSubmit={submit}>
        <input required placeholder="Your name" aria-label="Your name" />
        <input required type="email" placeholder="Your email" aria-label="Your email" />
        <textarea required rows={5} placeholder="Your message" aria-label="Your message" />
        <button className="btn or">Send message</button>
        <p role="status">{note}</p>
      </form>
    </section>
  );
}
