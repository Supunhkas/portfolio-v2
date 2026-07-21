import { architectureTopics } from "@/data/architecture-diagrams";
import { SectionHeading } from "@/components/shared/section-heading";
import { FlowDiagram } from "@/components/shared/diagram/flow-diagram";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Architecture() {
  return (
    <section id="architecture" className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Architecture & Engineering"
        title="How I think about systems"
        description="Beyond writing features — the architectural decisions, trade-offs, and engineering discipline behind every platform I ship."
      />

      <Tabs defaultValue={architectureTopics[0].id} className="mt-12">
        <TabsList className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
          {architectureTopics.map((topic) => (
            <TabsTrigger
              key={topic.id}
              value={topic.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {topic.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {architectureTopics.map((topic) => (
          <TabsContent key={topic.id} value={topic.id} className="mt-8 space-y-8">
            <p className="max-w-2xl text-sm text-pretty text-muted-foreground sm:text-base">
              {topic.narrative}
            </p>
            <div className="rounded-xl border border-border bg-card/40 p-6 sm:p-8">
              <FlowDiagram nodes={topic.nodes} />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
