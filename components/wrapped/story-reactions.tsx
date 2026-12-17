"use client";

import { useState } from "react";
import type { StoryReactionCounts } from "@/lib/mock-data";

type StoryReactionType = "fire" | "clap" | "wow";

type StoryReactionsProps = {
  username: string;
  initialCounts: StoryReactionCounts;
};

const reactionLabels: Record<StoryReactionType, { emoji: string; label: string }> =
  {
    fire: { emoji: "🔥", label: "Fogo" },
    clap: { emoji: "👏", label: "Palmas" },
    wow: { emoji: "😮", label: "Uau" },
  };

export function StoryReactions({
  username,
  initialCounts,
}: StoryReactionsProps) {
  const [selected, setSelected] = useState<StoryReactionType | null>(null);
  const [feedback, setFeedback] = useState("");

  function toggleReaction(type: StoryReactionType) {
    const next = selected === type ? null : type;
    setSelected(next);
    setFeedback(
      next
        ? `${reactionLabels[next].label} selecionado para @${username}.`
        : "Reação removida.",
    );
  }

  return (
    <div aria-label={`Reações para @${username}`} className="story-reactions">
      <div className="story-reaction-options">
        {(Object.keys(reactionLabels) as StoryReactionType[]).map((type) => (
          <button
            aria-label={`${reactionLabels[type].label}: ${
              initialCounts[type] + (selected === type ? 1 : 0)
            }`}
            aria-pressed={selected === type}
            className={`story-reaction${selected === type ? " story-reaction--selected" : ""}`}
            key={type}
            onClick={() => toggleReaction(type)}
            type="button"
          >
            <span aria-hidden="true" className="story-reaction-emoji">
              {reactionLabels[type].emoji}
            </span>
            <span className="story-reaction-count">
              {initialCounts[type] + (selected === type ? 1 : 0)}
            </span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="story-reaction-feedback">
        {feedback}
      </p>
    </div>
  );
}
