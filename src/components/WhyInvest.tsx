import type { InvestReason } from "@/types/project";
import { cardClasses } from "@/lib/ui";

/**
 * Built entirely from sourced, defensible facts kept with each project in
 * src/data/projects.ts — no rental-yield or price-appreciation percentages,
 * since those aren't verifiable claims to make on a real builder's behalf.
 */
export default function WhyInvest({ reasons }: { reasons: InvestReason[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
      {reasons.map((r) => (
        <div key={r.title} className={`p-5 sm:p-6 ${cardClasses}`}>
          <p className="text-sm font-bold text-sand-900">{r.title}</p>
          <p className="mt-2 text-sm text-sand-900/70">{r.body}</p>
        </div>
      ))}
    </div>
  );
}
