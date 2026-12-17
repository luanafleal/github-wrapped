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

async function InterceptedShareContent({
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

  return <ShareDialog mode="modal" wrapped={wrapped} />;
}

export default function InterceptedSharePage({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  return (
    <Suspense fallback={<div className="modal-fallback" aria-label="Carregando compartilhamento" />}>
      <InterceptedShareContent params={params} />
    </Suspense>
  );
}
