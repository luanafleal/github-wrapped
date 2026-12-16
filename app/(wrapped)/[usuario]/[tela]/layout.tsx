import type { ReactNode } from "react";

export default function StoryLayout({ children }: { children: ReactNode }) {
  return <div className="story-route-content">{children}</div>;
}
