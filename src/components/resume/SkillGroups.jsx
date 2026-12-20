import { groupBy } from "@/lib/data";
import { SKILL_GROUPS } from "@/lib/studio";

export default function SkillGroups({ skills }) {
  const groups = groupBy(skills, (s) => s.group);

  return (
    <div className="grid gap-px overflow-hidden border border-border/70 bg-border/60 sm:grid-cols-2">
      {Object.keys(groups).map((g) => (
        <div key={g} className="bg-background p-6 sm:p-7">
          <p className="text-sm font-medium text-primary">{SKILL_GROUPS[g] || g}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {groups[g].map((s) => (
              <span key={s.name} className="border border-border px-3 py-1.5 text-sm">{s.name}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}