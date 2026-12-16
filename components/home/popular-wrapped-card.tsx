import type { PopularWrapped } from "@/lib/mock-data";
import Link from "next/link";
import { getWrappedPath } from "@/lib/routes";

type PopularWrappedCardProps = {
  wrapped: PopularWrapped;
};

export function PopularWrappedCard({ wrapped }: PopularWrappedCardProps) {
  return (
    <Link
      aria-label={`Abrir Wrapped de ${wrapped.displayName}`}
      className={`popular-card popular-card--${wrapped.accent}`}
      href={getWrappedPath(wrapped.username)}
    >
      <article>
        <div className="popular-card-art" aria-hidden="true">
          <span className="card-art-orbit" />
          <span className="card-art-number">{wrapped.contributions}</span>
          <span className="card-art-label">CONTRIBUIÇÕES</span>
          <span className="card-art-spark">✳</span>
        </div>
        <div className="popular-card-info">
          <div className="popular-profile">
            <span className="avatar avatar--small">{wrapped.initials}</span>
            <div>
              <h3>{wrapped.username}</h3>
              <p>{wrapped.displayName}</p>
            </div>
          </div>
          <div className="popular-card-meta">
            <span>{wrapped.year} WRAPPED</span>
            <span>{wrapped.repositories} repositórios</span>
          </div>
        </div>
        <span aria-hidden="true" className="popular-card-arrow">
          ↗
        </span>
      </article>
    </Link>
  );
}
