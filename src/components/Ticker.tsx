import { skills } from "../data";
export default function Ticker() {
  const items = Array.from({ length: 4 }, () => skills).flat();
  return <div className="tick" aria-hidden="true"><div>{items.map((s, i) => <span key={i}>{s}</span>)}</div></div>;
}
