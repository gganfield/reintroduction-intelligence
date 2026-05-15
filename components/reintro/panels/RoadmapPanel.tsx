"use client";

import { ChevronDown } from "lucide-react";
import type { ProgramPhase } from "@/lib/types";
import { Card, CardHeader } from "../ui/Card";
import { PhaseRoadmap } from "../widgets/PhaseRoadmap";
import { Button } from "../ui/Button";

type Props = {
  phases: ProgramPhase[];
  openIds: Set<string>;
  onTogglePhase: (id: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
};

export function RoadmapPanel({
  phases,
  openIds,
  onTogglePhase,
  onExpandAll,
  onCollapseAll,
}: Props) {
  const allOpen = phases.every((p) => openIds.has(p.id));
  return (
    <div className="space-y-5 fade-up">
      <Card elevated>
        <CardHeader
          eyebrow="Long view"
          title="The 4-phase reintroduction roadmap"
          description="Where today fits in the bigger picture: from peak deficit to maintenance autopilot."
          action={
            <Button
              variant="subtle"
              size="sm"
              leadingIcon={<ChevronDown size={12} />}
              onClick={() => (allOpen ? onCollapseAll() : onExpandAll())}
            >
              {allOpen ? "Collapse all" : "Expand all"}
            </Button>
          }
        />
        <PhaseRoadmap
          phases={phases}
          openIds={openIds}
          onToggle={onTogglePhase}
        />
      </Card>
    </div>
  );
}
