import type { ReactNode } from "react";
import { PlaceTime } from "@/components/motion/PlaceTime";
import { LineGutter } from "@/components/layout/LineGutter";

/**
 * A framed panel around the main part of the home page: a thin top bar with the studio's place,
 * live time and coordinates, then the sections inside one rounded border.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1376px] px-3 pt-3 pb-8 sm:px-6 sm:pt-5 sm:pb-10 lg:px-12">
      <div className="page-frame border-line overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgba(21,37,45,0.04)]">
        <div className="border-line bg-alt text-muted flex items-center justify-between gap-4 border-b px-4 py-2.5 font-mono text-xs sm:px-6">
          <PlaceTime place="Pittsburgh, PA" tz="America/New_York" />
          <span className="hidden sm:inline">40.44° N · 79.99° W</span>
        </div>
        <LineGutter>{children}</LineGutter>
        {/* Status bar, like the bottom of a code editor */}
        <div className="border-line bg-alt text-muted flex items-center justify-between gap-4 border-t px-4 py-2.5 font-mono text-xs sm:px-6">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Taking new projects
          </span>
          <span className="hidden sm:inline">krio.studio</span>
        </div>
      </div>
    </div>
  );
}
