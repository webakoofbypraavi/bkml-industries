import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const droplet = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const onCompleteRef = useRef(onComplete);

  useLayoutEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useLayoutEffect(() => {
    let finished = false;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const finish = () => {
      if (finished) return;
      finished = true;
      onCompleteRef.current();
    };
    const failSafe = window.setTimeout(finish, 1800);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeline = gsap.timeline({ onComplete: finish });

    if (reduced) {
      timeline.to(root.current, { autoAlpha: 0, duration: 0.2, ease: "power1.out" });
    } else {
      timeline
        .fromTo(
          droplet.current,
          { scale: 0, opacity: 0, rotation: -12 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.26, ease: "back.out(2.2)" },
          0,
        )
        .to(
          droplet.current,
          {
            scale: 23,
            opacity: 0.88,
            borderRadius: "48% 52% 42% 58% / 55% 46% 54% 45%",
            duration: 0.42,
            ease: "power2.inOut",
          },
          0.28,
        )
        .fromTo(
          logo.current,
          { clipPath: "inset(50% 50% 50% 50% round 50%)", opacity: 0.6, scale: 0.96 },
          { clipPath: "inset(0% 0% 0% 0% round 6px)", opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" },
          0.3,
        )
        .to(droplet.current, { opacity: 0, duration: 0.18, ease: "power1.out" }, 0.58)
        .to(root.current, { boxShadow: "inset 0 0 70px rgba(232, 163, 34, 0.17)", duration: 0.2 }, 0.72)
        .to(
          root.current,
          { yPercent: -105, borderBottomLeftRadius: "50% 9%", borderBottomRightRadius: "50% 9%", duration: 0.3, ease: "power3.inOut" },
          1,
        );
    }

    return () => {
      window.clearTimeout(failSafe);
      timeline.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="bkml-preloader" ref={root} aria-hidden="true">
      <div className="preloader-liquid" ref={droplet} />
      <div className="preloader-logo-halo">
        <img className="preloader-logo" ref={logo} src="/bkml_logo_transparent.png" alt="" />
      </div>
    </div>
  );
}
