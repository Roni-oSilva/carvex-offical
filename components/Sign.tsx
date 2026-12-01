"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const ARROW = (
  <svg className="arrow" viewBox="0 0 64 56" aria-hidden="true">
    <path d="M2 18h30V4l30 24-30 24V38H2z" />
  </svg>
);

type Props = {
  tone: "lime" | "blue";
  dir: "r" | "l";
  num?: string;
  title: string;
  desc?: string;
  href?: string;
  external?: boolean;
  arrow?: boolean;
  tag?: string;
  index?: number;
  className?: string;
  children?: ReactNode;
};

/** Uma placa de sinalizacao pendurada no poste. */
export function Sign({ tone, dir, num, title, desc, href, external, arrow = true, tag, index = 0, className, children }: Props) {
  const reduce = useReducedMotion();
  const body = (
    <>
      {num && <span className="num">{num}</span>}
      <span className="txt">
        <b>{title}</b>
        {desc && <small>{desc}</small>}
        {children}
      </span>
      {tag && <span className="tag">{tag}</span>}
      {arrow && ARROW}
    </>
  );
  const cls = cn("sign", tone, dir, !href && "static", className);
  return (
    <motion.li
      className={cn("item", dir)}
      initial={reduce ? false : { opacity: 0, y: -18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {href ? (
        <a
          className={cls}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {body}
        </a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </motion.li>
  );
}

/** Rotulo pequeno, azul, no estilo dos cantos de um cartaz. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <li className="label" aria-hidden="false">
      <span>{children}</span>
    </li>
  );
}
