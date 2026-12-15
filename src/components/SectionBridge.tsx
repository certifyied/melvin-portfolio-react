
import { useReveal } from "../hooks";

export default function SectionBridge() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div className="section-bridge rv" ref={ref}>
      <span className="bridge-label">THE JOURNEY CONTINUES</span>

      <p>
        Every vision begins with an <em>idea.</em>
      </p>

      <div className="bridge-line">
        <span />
      </div>

      <span className="bridge-caption">
        Turning ideas into opportunities
      </span>
    </div>
  );
}
