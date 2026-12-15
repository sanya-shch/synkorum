import { Live } from "./live";
import { Play } from "lucide-react";

import { DemoButton } from "@/components/demo-button";

import { HeroBoard } from "./mocks";
import { PrimaryCta } from "./cta-link";

export const Hero = ({ isLoggedIn }: { isLoggedIn: boolean }) => (
  <section className="scroll-mt-20 border-t py-20 sm:py-24">
    <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="text-balance text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[64px]">
          Great ideas don&apos;t happen <span className="text-primary">in isolation.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          Bring your team&apos;s ideas to life on one infinite canvas. Brainstorm, sketch, diagram,
          and collaborate in real time, all in one shared workspace.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <PrimaryCta isLoggedIn={isLoggedIn} />
          {!isLoggedIn && <DemoButton />}
          <a
            href="#features"
            className="inline-flex h-12 items-center justify-center gap-x-2 rounded-xl border bg-card px-6 text-[15px] font-medium shadow-xs transition hover:bg-muted"
          >
            Explore the workspace
            <Play className="size-3.5" />
          </a>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          No complicated setup. Just open a board and start creating
          {!isLoggedIn && " - or try the demo, no sign-up needed"}.
        </p>
      </div>

      <Live className="relative">
        <HeroBoard />
      </Live>
    </div>
  </section>
);
