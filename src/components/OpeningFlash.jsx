import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

const STORAGE_KEY = "pzh-mind-opening-complete";
function shouldPlay() {
  try {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch { return false; }
}
export default function OpeningFlash() {
  const [active, setActive] = useState(shouldPlay);
  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setTimeout(() => {
      try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
      setActive(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [active]);
  if (!active) return null;
  return <div className="opening-flash" aria-hidden="true"><div className="opening-flash-halo" /><Zap className="opening-flash-bolt" strokeWidth={1.15} /><span className="opening-flash-wordmark">PZH <b>MIND</b></span><span className="opening-flash-caption">BUILD · THINK · AUTOMATE</span></div>;
}