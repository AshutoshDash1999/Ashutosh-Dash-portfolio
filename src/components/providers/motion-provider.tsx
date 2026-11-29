"use client";

import { LazyMotion } from "motion/react";

// domMax (not domAnimation) because the slide puzzle relies on `layout` animations.
const loadFeatures = () => import("motion/react").then((mod) => mod.domMax);

export function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
