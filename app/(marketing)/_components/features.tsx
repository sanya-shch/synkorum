import { GitBranch, Move, StickyNote, Users } from "lucide-react";

import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

const FEATURES = [
  {
    icon: Move,
    title: "Your ideas deserve more space.",
    text: "Explore ideas freely on a flexible canvas. Move, arrange, resize, and organize objects as your thinking evolves.",
    warm: false,
  },
  {
    icon: StickyNote,
    title: "Capture every thought.",
    text: "Collect ideas, write notes, and organize thoughts visually using colorful sticky notes and text.",
    warm: true,
  },
  {
    icon: GitBranch,
    title: "Make complex ideas clear.",
    text: "Use shapes, arrows, and visual structures to map out processes, explain concepts, and communicate ideas.",
    warm: false,
  },
  {
    icon: Users,
    title: "Work together, in real time.",
    text: "See collaborators’ cursors, selections, and changes as they happen. Everyone works on the same shared canvas.",
    warm: true,
  },
];

export const Features = () => (
  <section id="features" className="scroll-mt-20 border-t py-20 sm:py-24">
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
      <SectionHeading title="Everything you need to turn ideas into action.">
        <p className="max-w-xl">
          From the first rough sketch to a structured plan, Synkorum gives your team the tools to
          think visually.
        </p>
      </SectionHeading>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, text, warm }) => (
          <article
            key={title}
            className="group border bg-card p-7 transition-transform duration-300 hover:-translate-y-1"
          >
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
                warm ? "bg-coral/10 text-coral" : "bg-lavender text-primary",
              )}
            >
              <Icon className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
