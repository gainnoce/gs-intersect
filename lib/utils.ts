import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { UtilityWeights } from "@/lib/api"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// toFixed would show large-δ utilities (e.g. 1.4e-5) as 0.0000, so switch to significant figures outside [0.01, 1e6).
export function formatNum(v: number, decimals = 4): string {
  const a = Math.abs(v)
  return a !== 0 && (a < 0.01 || a >= 1e6) ? v.toPrecision(Math.max(decimals, 3)) : v.toFixed(decimals)
}

export const isDefaultWeights = (w: UtilityWeights) => w.gam === 1 && w.dlt === 1

export const weightsLabel = (w: UtilityWeights) => `γ = ${w.gam} · δ = ${w.dlt}`

export function utilityFormula(w: UtilityWeights, plr = "LR+", mb = "MB", html = false): string {
  const pow = (base: string, e: number) =>
    e === 1 ? base : html ? `${base}<sup>${e}</sup>` : `${base}^${e}`
  return `${pow(plr, w.gam)} × ${pow(mb, w.dlt)}`
}
