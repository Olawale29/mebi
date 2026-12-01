"use client";

import { useState } from "react";
import type { Department, TeamMember } from "@/data/team";
import { TeamCard } from "@/components/team/TeamCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

// Display order for the grouped sections
const DEPARTMENT_ORDER: Department[] = [
  "Design",
  "Engineering",
  "Marketing",
  "Operations",
  "People",
  "Finance",
  "Legal",
  "Leadership",
];

const DEPARTMENT_LABELS: Record<Department, string> = {
  Design: "Design",
  Engineering: "Engineering",
  Marketing: "Marketing",
  Operations: "Operations",
  People: "People & Admin",
  Finance: "Finance",
  Legal: "Legal",
  Leadership: "Leadership",
};

export function StaffRoster({ staff }: { staff: TeamMember[] }) {
  const [expanded, setExpanded] = useState(false);

  if (staff.length === 0) return null;

  // Group staff by department, preserving the display order above
  const grouped = DEPARTMENT_ORDER.map((dept) => ({
    department: dept,
    members: staff.filter((m) => m.department === dept),
  })).filter((g) => g.members.length > 0);

  return (
    <div className="mt-20 border-t border-ink/10 pt-14">
      <div className="flex items-center justify-between gap-6">
        <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
          Rest of the team
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Hide" : `View All (${staff.length})`}
        </Button>
      </div>

      {expanded && (
        <div className="mt-12 space-y-16">
          {grouped.map((group) => (
            <div key={group.department}>
              <div className="mb-8 flex items-center gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {DEPARTMENT_LABELS[group.department]}
                </h3>
                <span className="h-px flex-1 bg-ink/10" />
                <span className="text-xs text-muted">
                  {group.members.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
                {group.members.map((member, i) => (
                  <Reveal key={member.slug} delay={0.05 * i}>
                    <TeamCard member={member} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
