"use client";
import { useEffect, useRef } from "react";

export default function SplitIntro() {
  const wrapRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    function update() {
      const wrap = wrapRef.current;
      if (!wrap || !leftRef.current || !rightRef.current || !contentRef.current) return;

      const rect = wrap.getBoundingClientRect();
      const scrollDistance = wrap.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / scrollDistance, 0), 1);

      // STAGE 1 (0 → 0.35): headline is fully visible, holds briefly
      // STAGE 2 (0.35 → 0.65): headline fades/lifts out, wordmark fades in and comes together
      // STAGE 3 (0.65 → 1): wordmark holds fully formed, then section below takes over

      const contentOpacity = 1 - Math.min(Math.max((progress - 0.2) / 0.3, 0), 1);
      contentRef.current.style.opacity = contentOpacity;
      contentRef.current.style.transform = `translateY(${(1 - contentOpacity) * -30}px)`;
      contentRef.current.style.pointerEvents = contentOpacity < 0.05 ? "none" : "auto";

      const wordmarkOpacity = Math.min(Math.max((progress - 0.35) / 0.25, 0), 1);
      // Starts apart, converges together as it fades in
      const spread = (1 - Math.min(Math.max((progress - 0.35) / 0.3, 0), 1)) * 40;
      leftRef.current.style.transform = `translateX(-${spread}vw)`;
      rightRef.current.style.transform = `translateX(${spread}vw)`;
      leftRef.current.style.opacity = wordmarkOpacity;
      rightRef.current.style.opacity = wordmarkOpacity;
      leftRef.current.style.pointerEvents = wordmarkOpacity < 0.05 ? "none" : "auto";
      rightRef.current.style.pointerEvents = wordmarkOpacity < 0.05 ? "none" : "auto";

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrapRef} className="split-intro-wrap">
      <div className="split-intro-sticky">
        <div ref={contentRef} className="split-content">
          <div className="hero-kicker mono">A Bangalore-born community studio</div>
          <h1>THE ART OF<br /><span>showing up</span></h1>
          <div className="hero-scroll-hint mono">Keep scrolling</div>
        </div>
        <div className="split-text">
          <span ref={leftRef} className="split-half split-left">A LITTLE</span>
          <span ref={rightRef} className="split-half split-right">HUM</span>
        </div>
      </div>
    </div>
  );
}