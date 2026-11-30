"use client";

import { useEffect, useState } from "react";

export function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <>
      <span aria-hidden key={index} className="rise text-gradient inline-block">
        {roles[index]}
      </span>
      <span className="sr-only">{roles.join(", ")}</span>
    </>
  );
}
