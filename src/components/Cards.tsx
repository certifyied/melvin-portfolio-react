import { ventures } from "../data";
import { useReveal } from "../hooks";
function Block({ id, title, children }: { id: string; title: React.ReactNode; children: React.ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return <section id={id} className="rv" ref={ref}><div className="head"><h2>{title}</h2></div><div className="grid">{children}</div></section>;
}
const three = [1, 2, 3];
export function Ventures() {
  return <Block id="projects" title={<>My <em>Ventures</em></>}>{ventures.map((v) => <article key={v.name} className="card"><h3>{v.name}</h3><p><b>{v.role}</b></p>{v.text && <p style={{ marginTop: 10 }}>{v.text}</p>}</article>)}</Block>;
}
export function Blogs() {
  return <Block id="blogs" title={<>From the <em>Blog</em></>}>{three.map((i) => <article key={i} className="card"><h3>[Post title {i}]</h3><p>[One-line summary]</p></article>)}</Block>;
}
export function Testimonials() {
  return <Block id="testimonials" title={<>Client <em>Testimonials</em></>}>{three.map((i) => <figure key={i} className="card"><em>★</em><p>[Real client feedback {i}]</p><b>[Name, company]</b></figure>)}</Block>;
}
