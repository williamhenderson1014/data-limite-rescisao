"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  atraso?: number;
  className?: string;
  id?: string;
};

export default function Revelar({ children, atraso = 0, className, id }: Props) {
  const alvo = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const no = alvo.current;
    if (!no) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            setVisivel(true);
            observador.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    observador.observe(no);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={alvo}
      className={`revelar${visivel ? " visivel" : ""}${className ? ` ${className}` : ""}`}
      style={{ ["--atraso" as string]: `${atraso}ms` }}
    >
      {children}
    </div>
  );
}
