import Link from "next/link";
import { PopularWrappedCard } from "@/components/home/popular-wrapped-card";
import { popularWrappeds } from "@/lib/mock-data";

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

      <section aria-label="Ranking de Wrappeds fictícios" className="ranking-grid">
        {popularWrappeds.map((wrapped, index) => (
          <div className="ranking-item" key={wrapped.username}>
            <span className="ranking-position" aria-label={`Posição ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <PopularWrappedCard wrapped={wrapped} />
          </div>
        ))}
      </section>
    </main>
  );
}
