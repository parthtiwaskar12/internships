import React from "react";
import { MapPin, Users, ArrowRight } from "lucide-react";
import { SkillTag } from "./SkillTag";
import { Button } from "./Button";

type OpportunityKind = "Job" | "Internship";

export interface OpportunityCardProps {
  companyLogoText?: string;
  title: string;
  company: string;
  kind: OpportunityKind;
  location: string;
  applicants: number;
  salaryText: string;
  tags: string[];
  accent?: "purple" | "green";
}

export function OpportunityCard({
  companyLogoText = "US",
  title,
  company,
  kind,
  location,
  applicants,
  salaryText,
  tags,
  accent = "purple",
}: OpportunityCardProps) {
  const accentClass =
    accent === "green"
      ? "bg-[rgba(34,197,94,0.9)]"
      : "bg-[rgba(168,85,247,0.9)]";

  const applyVariant = accent === "green" ? "default" : "secondary";

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(18,28,51,0.75)] shadow-[var(--shadow-card)] backdrop-blur">
      <div className={`h-1 w-full ${accentClass}`} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl border border-white/10 bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/8 flex items-center justify-center text-xs font-bold text-white/90">
              {companyLogoText}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-white/95 leading-snug line-clamp-2">
                  {title}
                </h3>
                <span className="shrink-0 rounded-full border border-white/10 bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20/6 px-2 py-0.5 text-[10px] font-semibold text-white/75">
                  {kind}
                </span>
              </div>
              <p className="text-xs text-white/65 truncate">{company}</p>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/65">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {applicants}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {tags.slice(0, 3).map((t) => (
            <SkillTag key={t} label={t} />
          ))}
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/50">
              Salary
            </p>
            <p className="text-sm font-semibold text-white/90">{salaryText}</p>
          </div>

          <Button
            variant={applyVariant}
            size="sm"
            className={`rounded-xl px-4 ${
              accent === "green"
                ? "bg-[rgba(34,197,94,0.9)] hover:bg-[rgba(34,197,94,0.82)] text-white"
                : "bg-[rgba(168,85,247,0.9)] hover:bg-[rgba(168,85,247,0.82)] text-white"
            }`}
          >
            Apply <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute -inset-20 bg-[radial-gradient(closest-side,rgba(42,209,255,0.18),transparent_65%)]" />
      </div>
    </div>
  );
}
