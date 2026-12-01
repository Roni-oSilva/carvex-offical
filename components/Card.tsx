"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  tone: "dark" | "gold" | "light";
  num?: string;
  title: string;
  desc?: string;
  tag?: string;
  href?: string;
  external?: boolean;
  arrow?: boolean;
  index?: number;
  className?: string;
  children?: ReactNode;
};

const Arrow = () => (
  <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

/** Cartao retangular: fundo escuro, dourado ou claro. */
export function Card({ tone, num, title, desc, tag, href, external, arrow = true, index = 0, className, children }: Props) {
  const reduce = useReducedMotion();
  const inner = (
    <>
      <span className="top">
        {num && <span className="num">{num}</span>}
        {tag && <span className="tag">{tag}</span>}
      </span>
      <b>{title}</b>
      {desc && <small>{desc}</small>}
      {children}
      {arrow && href && <Arrow />}
    </>
  );
  const cls = cn("card", tone, !href && "static", className);
  return (
    <motion.li
      className="cell"
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay: Math.min(index, 3) * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {href ? (
        <a className={cls} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </motion.li>
  );
}

/** Rotulo de secao, estilo canto de cartaz. */
export function Label({ children }: { children: ReactNode }) {
  return <h2 className="label">{children}</h2>;
}
