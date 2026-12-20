import { WORKFLOW } from "@/lib/studio";

export default function WorkflowSteps() {
  return (
    <div className="grid gap-px overflow-hidden border border-border/70 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
      {WORKFLOW.map((step) => (
        <div key={step.num} className="bg-background p-7 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-2xl text-primary/30">{step.num}</span>
          </div>
          <h3 className="mt-6 text-lg font-semibold">{step.fa}</h3>
          <p className="mt-2 text-sm leading-[1.9] text-muted-foreground">{step.desc}</p>
        </div>
      ))}
    </div>
  );
}