"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  featuredWrapped,
  type MockWrapped,
  type StoryReactionCounts,
} from "@/lib/mock-data";
import { getStoryPath } from "@/lib/routes";
import { StoryReactions } from "@/components/wrapped/story-reactions";

const STORY_DURATION_MS = 8_000;

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.closest(
      "input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='searchbox'], [role='combobox'], [role='spinbutton'], [role='slider']",
    ) !== null
  );
}

type StoryPlayerProps = {
  wrapped?: MockWrapped;
  screen?: number;
  previousPath?: string;
  nextPath?: string;
  progressIndicator?: ReactNode;
  initialReactionCounts?: StoryReactionCounts;
};

export function StoryPlayer({
  wrapped = featuredWrapped,
  screen = 1,
  previousPath,
  nextPath,
  progressIndicator,
  initialReactionCounts,
}: StoryPlayerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef<number | null>(null);
  const navigationStartedRef = useRef(false);
  const storyPath = getStoryPath(wrapped.username, screen);
  const isActiveStory = pathname === storyPath;

  useEffect(() => {
    if (!isActiveStory || !previousPath || !nextPath) {
      return;
    }

    const previousDestination = previousPath;
    const nextDestination = nextPath;
    navigationStartedRef.current = false;

    function clearTimer() {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }

    function navigate(path: string) {
      if (navigationStartedRef.current) {
        return;
      }

      navigationStartedRef.current = true;
      clearTimer();
      router.push(path);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        isEditableTarget(event.target)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(previousDestination);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(nextDestination);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      navigate(nextDestination);
    }, STORY_DURATION_MS);

    return () => {
      clearTimer();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isActiveStory, nextPath, previousPath, router, screen]);

  function prepareLinkNavigation(event: { preventDefault: () => void }) {
    if (navigationStartedRef.current) {
      event.preventDefault();
      return;
    }

    navigationStartedRef.current = true;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  const stories = [
    {
      kicker: "SEU ANO EM NÚMEROS",
      title: "Você fez acontecer.",
      value: wrapped.contributions.toLocaleString("pt-BR"),
      label: "contribuições e contando",
    },
    {
      kicker: "REPOSITÓRIOS",
      title: "Você criou espaços.",
      value: wrapped.repositories.toLocaleString("pt-BR"),
      label: "repositórios no seu ano",
    },
    {
      kicker: "LINGUAGENS",
      title: "Sua linguagem falou.",
      value: "TypeScript",
      label: "linguagem em destaque",
    },
    {
      kicker: "CONSISTÊNCIA",
      title: "Você voltou.",
      value: "48",
      label: "dias ativos na demonstração",
    },
    {
      kicker: "ENCERRAMENTO",
      title: "Seu ano virou história.",
      value: "2026",
      label: "pronta para compartilhar",
    },
  ];
  const story = stories[screen - 1] ?? stories[0];

  return (
    <div className="story-player">
      <article
        aria-label={`Tela ${screen} de 5 do Wrapped de ${wrapped.displayName}`}
        className="story-screen"
      >
        <div aria-hidden="true" className="story-glow" />
        {progressIndicator}
        <div className="story-user">
          <span className="avatar story-avatar">{wrapped.initials}</span>
          <span>@{wrapped.username}</span>
          <span className="story-year">{wrapped.year}</span>
        </div>
        <div className="story-content">
          <p className="story-kicker">{story.kicker}</p>
          <h2>{story.title}</h2>
          <div className="story-stat">
            <span className="stat-number">{story.value}</span>
            <span className="stat-label">{story.label}</span>
          </div>
          <div aria-hidden="true" className="story-chart">
            {wrapped.weeklyActivity.map((height, index) => (
              <span
                className={`story-bar${index === 5 ? " story-bar--highlight" : ""}`}
                key={`${height}-${index}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="chart-labels" aria-hidden="true">
            <span>JAN</span>
            <span>JUN</span>
            <span>DEZ</span>
          </div>
          {initialReactionCounts ? (
            <StoryReactions
              initialCounts={initialReactionCounts}
              username={wrapped.username}
            />
          ) : null}
        </div>
        <div className="story-bottom">
          <span>UM COMMIT DE CADA VEZ ✳</span>
          <span>{String(screen).padStart(2, "0")} / 05</span>
        </div>
        {previousPath ? (
          <Link
            aria-label="Voltar história"
            className="story-control story-control--previous"
            href={previousPath}
            onNavigate={prepareLinkNavigation}
          >
            ‹
          </Link>
        ) : (
          <button
            aria-label="Voltar história (prévia estática)"
            className="story-control story-control--previous"
            disabled
            type="button"
          >
            ‹
          </button>
        )}
        {nextPath ? (
          <Link
            aria-label={screen === 5 ? "Abrir compartilhamento" : "Avançar história"}
            className="story-control story-control--next"
            href={nextPath}
            onNavigate={prepareLinkNavigation}
          >
            ›
          </Link>
        ) : (
          <button
            aria-label="Avançar história (prévia estática)"
            className="story-control story-control--next"
            disabled
            type="button"
          >
            ›
          </button>
        )}
      </article>
      <p className="player-caption">
        <span aria-hidden="true" className="player-caption-dot" />
        PREVIEW DO STORY
      </p>
    </div>
  );
}

export function StoryPreviewProgress() {
  return (
    <div aria-label="História 1 de 5" className="story-progress" role="img">
      {Array.from({ length: 5 }, (_, index) => (
        <span
          className={`progress-segment${index === 0 ? " progress-segment--complete" : ""}`}
          key={index}
        />
      ))}
    </div>
  );
}
