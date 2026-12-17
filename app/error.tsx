"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function WrappedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <main
      className="site-shell error-page"
      role="alert"
      aria-labelledby="error-title"
    >
      <section className="error-card">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          ERRO TEMPORÁRIO
        </p>
        <h1 id="error-title">Não foi possível carregar o Wrapped.</h1>
        <p>
          Isto pode ter sido causado por uma falha de conexão ou por uma
          resposta inesperada. Tente novamente em alguns instantes.
        </p>
        <div className="error-actions">
          <button
            type="button"
            className="primary-route-link"
            onClick={() => reset()}
          >
            Tentar de novo
          </button>
          <Link className="secondary-route-link" href="/">
            Voltar ao início
          </Link>
        </div>
      </section>
    </main>
  );
}
