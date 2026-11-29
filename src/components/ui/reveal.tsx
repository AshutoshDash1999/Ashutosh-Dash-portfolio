"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

type RevealState = "static" | "hidden" | "shown";

// Server HTML is always visible; only content still below the fold after hydration gets hidden and revealed on scroll.
export function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setState("shown");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -50px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn(
        "transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] data-[reveal=hidden]:translate-y-8 data-[reveal=hidden]:opacity-0 data-[reveal=hidden]:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
