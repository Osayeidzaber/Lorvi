"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Line = { slug: string; size?: string; qty: number };
type Removed = { line: Line; index: number } | null;
type Cart = {
  lines: Line[];
  add: (l: Line) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  undo: () => void;
  removed: Removed;
  clear: () => void;
  ready: boolean;
};

const Ctx = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [removed, setRemoved] = useState<Removed>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setLines(JSON.parse(localStorage.getItem("lorvi-cart") || "[]")); } catch {}
    setReady(true);
  }, []);
  const save = (next: Line[]) => { setLines(next); localStorage.setItem("lorvi-cart", JSON.stringify(next)); };
  return (
    <Ctx.Provider value={{
      lines, removed, ready,
      add: (l) => {
        const i = lines.findIndex((x) => x.slug === l.slug && x.size === l.size);
        save(i < 0 ? [...lines, l] : lines.map((x, j) => (j === i ? { ...x, qty: Math.min(5, x.qty + l.qty) } : x)));
      },
      setQty: (i, qty) => save(lines.map((x, j) => (j === i ? { ...x, qty: Math.max(1, Math.min(5, qty)) } : x))),
      remove: (i) => { setRemoved({ line: lines[i], index: i }); save(lines.filter((_, j) => j !== i)); },
      // put it back in the same spot it left from
      undo: () => { if (!removed) return; const n = [...lines]; n.splice(removed.index, 0, removed.line); save(n); setRemoved(null); },
      clear: () => { save([]); setRemoved(null); },
    }}>{children}</Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx)!;
