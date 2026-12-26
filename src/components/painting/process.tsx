import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    number: "01",
    title: "Request a Free Estimate",
    description:
      "Fill out the free estimate form or call (814) 812-1759 and tell us what you'd like painted, repaired or cleaned.",
  },
  {
    number: "02",
    title: "Discuss Your Project",
    description:
      "We learn about the space, the surfaces and your timing, and answer your questions so you know what to expect.",
  },
  {
    number: "03",
    title: "Bring Your Project to Life",
    description:
      "Once the plan is set, the work gets underway and is finished cleanly, so you can enjoy the result.",
  },
];

export function Process() {
  return (
    <section className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Painting Project, Made Simple"
          description="Three steps from your first message to finished work."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
            aria-hidden
          />
          <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {STEPS.map((step) => (
              <div
                key={step.number}
                data-reveal
                className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
              >
                <span className="flex size-14 items-center justify-center rounded-full border-2 border-accent bg-background font-display text-xl font-semibold text-accent-text shadow-sm">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-primary">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
