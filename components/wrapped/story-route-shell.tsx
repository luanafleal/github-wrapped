"use client";

import { Suspense, type ReactNode } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { StoryProgress } from "@/components/wrapped/story-progress";
import { isValidStoryScreen } from "@/lib/routes";

type StoryRouteShellProps = {
  children: ReactNode;
  navigation: ReactNode;
};

function StoryProgressFallback() {
  return (
    <div aria-hidden="true" className="story-progress">
      {Array.from({ length: 5 }, (_, index) => (
        <span className="progress-segment" key={index} />
      ))}
    </div>
  );
}

export function StoryRouteShell({
  children,
  navigation,
}: StoryRouteShellProps) {
  const segment = useSelectedLayoutSegment();

  if (!segment || !isValidStoryScreen(segment)) {
    return children;
  }

  return (
    <main className="story-route-page">
      {navigation}
      <div className="story-route-player">
        <Suspense fallback={<StoryProgressFallback />}>
          <StoryProgress total={5} />
        </Suspense>
        {children}
      </div>
    </main>
  );
}
