/**
 * Wrapper consistente para bloques KaTeX con scroll horizontal.
 */

"use client";

import { BlockMath } from "react-katex";

interface MathBlockProps {
  math: string;
  className?: string;
}

export function MathBlock({ math, className = "" }: MathBlockProps) {
  return (
    <div className={`math-block overflow-x-auto py-1 text-[var(--color-text-primary)] ${className}`}>
      <BlockMath math={math} />
    </div>
  );
}
