import { Suspense } from "react";
import { notFound } from "next/navigation";
import { StoryLoading } from "@/components/wrapped/story-loading";
import { StoryPlayer } from "@/components/wrapped/story-player";
import {
  getStoryData,
  isKnownUsername,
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

  if (
    !normalized ||
    !isKnownUsername(normalized) ||
    !isValidStoryScreen(tela)
  ) {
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
    <StoryPlayer
      wrapped={wrapped}
      screen={screen}
      previousPath={previousPath}
      nextPath={nextPath}
    />
  );
}

export default function StoryPage({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  return (
    <Suspense fallback={<StoryLoading />}>
      <StoryContent params={params} />
    </Suspense>
  );
}
