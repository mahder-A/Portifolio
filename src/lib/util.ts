import { SITE } from "@/content/site";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function esc(s: unknown): string {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
/** *text* → <em>text</em> */
export const rich = (s: string) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
/** **text** → <strong>text</strong> */
export const bold = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const projectBySlug = (slug: string) => SITE.projects.find((p) => p.slug === slug) || null;
/** Link to a case study, for next/link (the base path is added automatically). */
export const caseHref = (slug: string) => "/case-studies/#" + encodeURIComponent(slug);
export const reducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
