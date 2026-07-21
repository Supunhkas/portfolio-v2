import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatCard } from "@/components/shared/stat-card";
import { StaggerList, StaggerItem } from "@/components/shared/stagger-list";

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Achievements"
        title="Outcomes, not just output"
        description="The measurable impact behind the systems I've built."
      />

      <StaggerList className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {achievements.map((achievement) => (
          <StaggerItem key={achievement.id}>
            <StatCard achievement={achievement} />
          </StaggerItem>
        ))}
      </StaggerList>
    </section>
  );
}
