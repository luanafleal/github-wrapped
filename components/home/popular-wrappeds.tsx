import { popularWrappeds } from "@/lib/mock-data";
import { PopularWrappedCard } from "./popular-wrapped-card";

export function PopularWrappeds() {
  return (
    <section aria-labelledby="popular-title" className="popular-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">
            <span className="eyebrow-line" />
            A COMUNIDADE JÁ ESTÁ CONTANDO
          </p>
          <h2 id="popular-title">
            Wrappeds <span>populares</span>
          </h2>
        </div>
        <p className="section-aside">
          Histórias fictícias.
          <br />
          Inspiração de verdade.
        </p>
      </div>
      <div className="popular-grid">
        {popularWrappeds.map((wrapped) => (
          <PopularWrappedCard key={wrapped.username} wrapped={wrapped} />
        ))}
      </div>
    </section>
  );
}
