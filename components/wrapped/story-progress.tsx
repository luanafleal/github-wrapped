"use client";

import { useParams } from "next/navigation";
import { isValidStoryScreen } from "@/lib/routes";

type StoryProgressProps = {
  total: number;
};

export function StoryProgress({ total }: StoryProgressProps) {
  const params = useParams<{ tela: string }>();
  const tela = typeof params.tela === "string" ? params.tela : "1";
  const current = isValidStoryScreen(tela) ? Number(tela) : 1;

  return (
    <div
      aria-label={`História ${current} de ${total}`}
      className="story-progress"
      role="img"
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          className={`progress-segment${index + 1 < current ? " progress-segment--complete" : ""}${index + 1 === current ? " progress-segment--current" : ""}`}
          key={index}
        />
      ))}
    </div>
  );
}
