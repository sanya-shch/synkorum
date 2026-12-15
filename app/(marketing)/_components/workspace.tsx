import { Folder, Star, UserPlus } from "lucide-react";

import { DashboardMock } from "./mocks";
import { Live } from "./live";
import { SectionHeading } from "./section-heading";

export const Workspace = () => (
  <section className="pb-20 sm:pb-24">
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="Everything your team needs, in one place.">
            <p>Keep your boards organized and your team connected with dedicated workspaces.</p>
          </SectionHeading>

          <ul className="mt-7 space-y-4">
            <li className="flex items-center gap-x-3 text-[15px]">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
                <Folder className="size-4" />
              </span>
              Multiple organizations and member roles
            </li>
            <li className="flex items-center gap-x-3 text-[15px]">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-coral/10 text-coral">
                <Star className="size-4" />
              </span>
              Board management, favorites, and search
            </li>
            <li className="flex items-center gap-x-3 text-[15px]">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
                <UserPlus className="size-4" />
              </span>
              Invite teammates to your workspace
            </li>
          </ul>
        </div>

        <Live>
          <DashboardMock />
        </Live>
      </div>
    </div>
  </section>
);
