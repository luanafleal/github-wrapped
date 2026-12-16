"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import type { MockWrapped } from "@/lib/mock-data";
import { getWrappedPath } from "@/lib/routes";

type ShareDialogProps = {
  wrapped: MockWrapped;
  mode: "modal" | "page";
};

export function ShareDialog({ wrapped, mode }: ShareDialogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [feedback, setFeedback] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFeedback("Link copiado!");
    } catch {
      setFeedback("Não foi possível copiar. Use o endereço da barra do navegador.");
    }
  }

  async function shareLink() {
    const shareData = {
      title: `GitHub Wrapped de @${wrapped.username}`,
      text: "Veja esta demonstração do GitHub Wrapped.",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setFeedback("Compartilhamento concluído!");
      } catch {
        setFeedback("Compartilhamento cancelado.");
      }
      return;
    }

    await copyLink();
  }

  const content = (
    <>
      <header className="share-header">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          COMPARTILHAR
        </p>
        {mode === "modal" ? (
          <button
            aria-label="Fechar compartilhamento"
            className="share-close"
            onClick={() => router.back()}
            type="button"
          >
            ×
          </button>
        ) : null}
      </header>
      <h2 id="share-dialog-title">Compartilhar seu GitHub Wrapped</h2>
      <div className="share-preview">
        <span className="avatar share-avatar">{wrapped.initials}</span>
        <div>
          <strong>@{wrapped.username}</strong>
          <span>{wrapped.contributions.toLocaleString("pt-BR")} contribuições fictícias</span>
        </div>
      </div>
      <p className="share-url">
        {pathname}
      </p>
      <div className="share-actions">
        <button className="primary-route-link" onClick={copyLink} type="button">
          Copiar link
        </button>
        <button className="secondary-route-link" onClick={shareLink} type="button">
          Compartilhar
        </button>
      </div>
      <p aria-live="polite" className="share-feedback">
        {feedback || "Prévia visual — não há integração com redes sociais nesta etapa."}
      </p>
      {mode === "page" ? (
        <Link className="share-back-link" href={getWrappedPath(wrapped.username)}>
          ← Voltar à capa
        </Link>
      ) : null}
    </>
  );

  if (mode === "modal") {
    return (
      <Modal
        titleId="share-dialog-title"
        onClose={() => router.back()}
      >
        {content}
      </Modal>
    );
  }

  return (
    <main className="site-shell share-page">
      <section className="share-page-card">{content}</section>
    </main>
  );
}
