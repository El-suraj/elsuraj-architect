import { useEffect, useRef } from "react";
import fallback from "./workspace.svg?raw";

export default function DevWorkspace() {
  const figure = useRef<HTMLElement>(null);
  useEffect(() => {
    const target = figure.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    let canceled = false;
    let cleanup: (() => void) | undefined;
    const loading = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loading.disconnect();
      void import("./dev-workspace.js").then(({ mountDevWorkspace }) => {
        if (!canceled) cleanup = mountDevWorkspace(target);
      }).catch(() => {
        // The illustrated workspace remains usable if loading 3D fails.
      });
    }, { rootMargin: "280px" });
    loading.observe(target);
    return () => {
      canceled = true;
      loading.disconnect();
      cleanup?.();
    };
  }, []);
  return (
    <figure ref={figure} className="workstation" aria-hidden="true">
      <div className="workstation-bar"><span>DEV WORKSPACE</span><span className="workstation-live">ONLINE</span></div>
      <div className="workspace-stage">
        <div className="workspace-model" dangerouslySetInnerHTML={{ __html: fallback }} />
      </div>
      <div className="workstation-foot"><span>ELSURAJ / LAB</span><span>LOCAL ENV : READY</span></div>
    </figure>
  );
}
