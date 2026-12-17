import { Suspense } from "react";
import Link from "next/link";
import { PopularWrappedCard } from "@/components/home/popular-wrapped-card";
import {
  getMostReactedWrappeds,
  getMostViewedWrappeds,
  type RankedWrapped,
} from "@/lib/mock-data";

type RankingKind = "viewed" | "reacted";

function RankingList({
  entries,
  kind,
}: {
  entries: RankedWrapped[];
  kind: RankingKind;
}) {
  const metric =
    kind === "viewed" ? "visualizações fictícias" : "reações fictícias";

  return (
    <ol
      aria-label={
        kind === "viewed"
          ? "Wrappeds mais visualizados"
          : "Wrappeds mais reagidos"
      }
      className="ranking-grid"
    >
      {entries.map(({ wrapped, count }, index) => (
        <li className="ranking-item" key={wrapped.username}>
          <span aria-hidden="true" className="ranking-position">
            {String(index + 1).padStart(2, "0")}
          </span>
          <PopularWrappedCard wrapped={wrapped} />
          <p className="ranking-metric">
            {count.toLocaleString("pt-BR")} {metric}
          </p>
        </li>
      ))}
    </ol>
  );
}

async function MostViewedWrappeds() {
  const entries = await getMostViewedWrappeds();
  return <RankingList entries={entries} kind="viewed" />;
}

async function MostReactedWrappeds() {
  const entries = await getMostReactedWrappeds();
  return <RankingList entries={entries} kind="reacted" />;
}

function RankingSectionLoading({ kind }: { kind: RankingKind }) {
  const label =
    kind === "viewed" ? "mais visualizados" : "mais reagidos";

  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={`ranking-section-loading ranking-section-loading--${kind}`}
      role="status"
    >
      <p className="ranking-loading-message">
        Carregando Wrappeds {label}...
      </p>
      <div aria-hidden="true" className="ranking-grid">
        {Array.from({ length: 3 }, (_, index) => (
          <div className="ranking-item" key={index}>
            <span className="ranking-position ranking-skeleton-position" />
            <div className="ranking-skeleton-card">
              <div className="ranking-skeleton-art">
                <span />
                <span />
              </div>
              <div className="ranking-skeleton-info">
                <span />
                <span />
              </div>
            </div>
            <span className="ranking-skeleton-metric" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MostViewedLoading() {
  return <RankingSectionLoading kind="viewed" />;
}

function MostReactedLoading() {
  return <RankingSectionLoading kind="reacted" />;
}

export default function RankingPage() {
  return (
    <main className="site-shell ranking-page">
      <header className="ranking-header">
        <Link className="ranking-back" href="/">
          ← Voltar ao início
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-line" />
          RANKING FICTÍCIO
        </p>
        <h1>
          Wrappeds em <span>destaque.</span>
        </h1>
        <p className="ranking-description">
          Uma seleção visual de demonstração, sem dados reais do GitHub.
        </p>
      </header>

      <section
        aria-labelledby="most-viewed-heading"
        className="ranking-section ranking-section--viewed"
      >
        <div className="ranking-section-heading">
          <h2 id="most-viewed-heading">Wrappeds mais visualizados</h2>
          <p>Contagens fictícias para demonstração</p>
        </div>
        <Suspense fallback={<MostViewedLoading />}>
          <MostViewedWrappeds />
        </Suspense>
      </section>

      <section
        aria-labelledby="most-reacted-heading"
        className="ranking-section ranking-section--reacted"
      >
        <div className="ranking-section-heading">
          <h2 id="most-reacted-heading">Wrappeds mais reagidos</h2>
          <p>Contagens fictícias para demonstração</p>
        </div>
        <Suspense fallback={<MostReactedLoading />}>
          <MostReactedWrappeds />
        </Suspense>
      </section>
    </main>
  );
}
