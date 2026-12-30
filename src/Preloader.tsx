import { useEffect, useRef } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timeout = window.setTimeout(() => onCompleteRef.current(), 900);
    return () => {
      window.clearTimeout(timeout);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="bkml-preloader" aria-hidden="true">
      <img className="preloader-logo" src="/bkml_logo_transparent.png" alt="BKML Industries" />
    </div>
  );
}
