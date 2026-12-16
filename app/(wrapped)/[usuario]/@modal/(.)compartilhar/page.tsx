import { Suspense } from "react";
import { normalizeUsername, getWrappedByUsername } from "@/lib/mock-data";
import { ShareDialog } from "@/components/wrapped/share-dialog";

export function generateStaticParams() {
  return [
    { usuario: "lina.codes" },
    { usuario: "maria-builds" },
    { usuario: "pedro.dev" },
    { usuario: "bia.codes" },
  ];
}

async function InterceptedShareContent({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  const { usuario } = await params;
  const wrapped = getWrappedByUsername(normalizeUsername(usuario));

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
