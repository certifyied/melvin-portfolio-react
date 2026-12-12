import { useState, type ReactNode } from "react";
// Put the cut-out photo at public/photo.png (transparent background).
export default function Photo({ children }: { children?: ReactNode }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="photo">
      {ok ? <img src="/photo.png" alt="Melvin Thambi" onError={() => setOk(false)} /> : <div className="ph">Add public/photo.png</div>}
      {children}
    </div>
  );
}
