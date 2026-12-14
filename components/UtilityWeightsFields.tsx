"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Info } from "lucide-react";

const WEIGHT_MAX = 10;

// Number() rather than parseFloat so "2,5" is rejected instead of silently read as 2.
export function isValidWeight(s: string): boolean {
  const v = Number(s);
  return s.trim() !== "" && Number.isFinite(v) && v > 0 && v <= WEIGHT_MAX;
}

interface Props {
  gam:     string;
  dlt:     string;
  setGam:  (v: string) => void;
  setDlt:  (v: string) => void;
  invalid: Set<string>;
  ic:      (name: string) => string;
}

function WeightLabel({ label, tooltip, error, htmlFor }: { label: string; tooltip: string; error: boolean; htmlFor: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Label htmlFor={htmlFor} className={`text-xs font-medium ${error ? "text-red-500" : "text-az-graphite"}`}>
        {label}
      </Label>
      <Tooltip>
        <TooltipTrigger aria-label={`Info: ${label}`}>
          <Info className={`w-3 h-3 cursor-help ${error ? "text-red-400" : "text-az-platinum"}`} />
        </TooltipTrigger>
        <TooltipContent className="max-w-56 text-xs bg-az-graphite border-az-graphite text-white">
          {tooltip}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

export function UtilityWeightsFields({ gam, dlt, setGam, setDlt, invalid, ic }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-[10px] uppercase tracking-widest text-az-platinum font-semibold">Utility Weights</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <WeightLabel
            label="PLR weight (γ)"
            htmlFor="utility-gam"
            error={invalid.has("gam")}
            tooltip={`Exponent on the positive likelihood ratio (power / α) in U = PLR^γ × MB^δ. Default 1, as in the paper. Raising γ relative to δ favours higher power and larger trials. Must be > 0 and ≤ ${WEIGHT_MAX}.`}
          />
          <Input id="utility-gam" inputMode="decimal" value={gam} onChange={e => setGam(e.target.value)} className={ic("gam")} placeholder="1" />
        </div>
        <div className="space-y-1.5">
          <WeightLabel
            label="MB weight (δ)"
            htmlFor="utility-dlt"
            error={invalid.has("dlt")}
            tooltip={`Exponent on the minimum detectable benefit (MB) in U = PLR^γ × MB^δ. Default 1, as in the paper. Raising δ relative to γ favours larger minimum detectable effects and smaller trials. Must be > 0 and ≤ ${WEIGHT_MAX}.`}
          />
          <Input id="utility-dlt" inputMode="decimal" value={dlt} onChange={e => setDlt(e.target.value)} className={ic("dlt")} placeholder="1" />
        </div>
      </div>
      <p className="text-[10px] text-az-platinum leading-relaxed">
        U = PLR<sup>γ</sup> × MB<sup>δ</sup> · default γ = δ = 1
      </p>
    </div>
  );
}
