import Link from "next/link";
import type { ReactNode } from "react";
import { featuredWrapped, type MockWrapped } from "@/lib/mock-data";

type StoryPlayerProps = {
  wrapped?: MockWrapped;
  screen?: number;
  previousPath?: string;
  nextPath?: string;
  progressIndicator?: ReactNode;
};

export function StoryPlayer({
  wrapped = featuredWrapped,
  screen = 1,
  previousPath,
  nextPath,
  progressIndicator,
}: StoryPlayerProps) {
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
          className={`progress-segment${index === 0 ? " progress-segment--active" : ""}`}
          key={index}
        />
      ))}
    </div>
  );
}
