import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  normalizeUsername,
  getWrappedByUsername,
  isKnownUsername,
  knownWrappedUsernames,
} from "@/lib/mock-data";
import { ShareDialog } from "@/components/wrapped/share-dialog";

export function generateStaticParams() {
  return knownWrappedUsernames.map((usuario) => ({ usuario }));
}

async function ShareContent({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  const normalized = normalizeUsername(usuario);

  if (!normalized || !isKnownUsername(normalized)) {
    notFound();
  }

  const wrapped = getWrappedByUsername(normalized);

  return <ShareDialog mode="page" wrapped={wrapped} />;
}

export default function SharePage({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  return (
    <Suspense fallback={<main className="site-shell share-page"><div className="share-page-card">Carregando compartilhamento...</div></main>}>
      <ShareContent params={params} />
    </Suspense>
  );
}
