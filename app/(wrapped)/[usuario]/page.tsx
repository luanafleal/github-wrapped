import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WrappedCover } from "@/components/wrapped/wrapped-cover";
import {
  getWrappedByUsername,
  isKnownUsername,
  knownWrappedUsernames,
  normalizeUsername,
} from "@/lib/mock-data";
import { getSharePath, getStoryPath, getWrappedPath } from "@/lib/routes";

export function generateStaticParams() {
  return knownWrappedUsernames.map((usuario) => ({ usuario }));
}

async function UserCoverContent({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  const normalized = normalizeUsername(usuario);

  if (!normalized) {
    notFound();
  }

  const wrapped = getWrappedByUsername(normalized);

  return (
    <main className="site-shell dynamic-page">
      <nav aria-label="Navegação da capa" className="dynamic-nav">
        <Link href="/">← Voltar ao início</Link>
        <span>{isKnownUsername(normalized) ? "Dados fictícios" : "Demonstração neutra"}</span>
      </nav>

      <section className="cover-route">
        <div className="cover-route-card">
          <WrappedCover wrapped={wrapped} />
        </div>
        <div className="cover-route-actions">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            GITHUB WRAPPED
          </p>
          <h1>@{wrapped.username}</h1>
          <p>
            {isKnownUsername(normalized)
              ? `${wrapped.displayName} · retrospectiva fictícia de ${wrapped.year}.`
              : "Este usuário não está nos dados mockados. Os números abaixo são apenas uma demonstração visual."}
          </p>
          <div className="dynamic-actions">
            <Link className="primary-route-link" href={getStoryPath(wrapped.username, 1)}>
              Ver primeira tela
            </Link>
            <Link className="secondary-route-link" href={getSharePath(wrapped.username)}>
              Compartilhar
            </Link>
          </div>
          <Link className="dynamic-home-link" href={getWrappedPath(wrapped.username)}>
            Atualizar capa
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function UserCoverPage({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  return (
    <Suspense fallback={<main className="site-shell dynamic-page">Carregando capa...</main>}>
      <UserCoverContent params={params} />
    </Suspense>
  );
}
