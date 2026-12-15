import { featuredWrapped } from "@/lib/mock-data";

export function StoryPlayer() {
  return (
    <div className="story-player">
      <article
        aria-label="Prévia fictícia de uma tela do Wrapped de Lina Costa"
        className="story-screen"
      >
        <div aria-hidden="true" className="story-glow" />
        <div
          aria-label="História 1 de 5"
          className="story-progress"
          role="img"
        >
          <span className="progress-segment progress-segment--active" />
          <span className="progress-segment" />
          <span className="progress-segment" />
          <span className="progress-segment" />
          <span className="progress-segment" />
        </div>
        <div className="story-user">
          <span className="avatar story-avatar">{featuredWrapped.initials}</span>
          <span>@{featuredWrapped.username}</span>
          <span className="story-year">{featuredWrapped.year}</span>
        </div>
        <div className="story-content">
          <p className="story-kicker">SEU ANO EM NÚMEROS</p>
          <h2>
            Você fez
            <br />
            acontecer.
          </h2>
          <div className="story-stat">
            <span className="stat-number">
              {featuredWrapped.contributions.toLocaleString("pt-BR")}
            </span>
            <span className="stat-label">contribuições e contando</span>
          </div>
          <div aria-hidden="true" className="story-chart">
            {featuredWrapped.weeklyActivity.map((height, index) => (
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
          <span>01 / 05</span>
        </div>
        <button
          aria-label="Voltar história (prévia estática)"
          className="story-control story-control--previous"
          disabled
          type="button"
        >
          ‹
        </button>
        <button
          aria-label="Avançar história (prévia estática)"
          className="story-control story-control--next"
          disabled
          type="button"
        >
          ›
        </button>
      </article>
      <p className="player-caption">
        <span aria-hidden="true" className="player-caption-dot" />
        PREVIEW DO STORY
      </p>
    </div>
  );
}
