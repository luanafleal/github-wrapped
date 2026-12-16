import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoryPlayer } from "@/components/wrapped/story-player";
import {
  getStoryData,
  knownWrappedUsernames,
  normalizeUsername,
} from "@/lib/mock-data";
import {
  getSharePath,
  getStoryPath,
  getWrappedPath,
  isValidStoryScreen,
} from "@/lib/routes";

export function generateStaticParams() {
  return knownWrappedUsernames.flatMap((usuario) =>
    ["1", "2", "3", "4", "5"].map((tela) => ({ usuario, tela })),
  );
}

async function StoryContent({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  const { usuario, tela } = await params;
  const normalized = normalizeUsername(usuario);

  if (!normalized || !isValidStoryScreen(tela)) {
    notFound();
  }

  const screen = Number(tela);
  const wrapped = getStoryData(normalized);
  const previousPath =
    screen === 1
      ? getWrappedPath(wrapped.username)
      : getStoryPath(wrapped.username, screen - 1);
  const nextPath =
    screen === 5
      ? getSharePath(wrapped.username)
      : getStoryPath(wrapped.username, screen + 1);

  return (
    <main className="story-route-page">
      <nav aria-label="Navegação do Wrapped" className="story-route-nav">
        <Link href={getWrappedPath(wrapped.username)}>← Capa</Link>
        <span>Dados fictícios · Tela {screen} de 5</span>
      </nav>
      <div className="story-route-player">
        <StoryPlayer
          wrapped={wrapped}
          screen={screen}
          previousPath={previousPath}
          nextPath={nextPath}
        />
      </div>
    </main>
  );
}

export default function StoryPage({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  return (
    <Suspense fallback={<main className="story-route-page">Carregando história...</main>}>
      <StoryContent params={params} />
    </Suspense>
  );
}
