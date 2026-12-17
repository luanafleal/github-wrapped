import Link from "next/link";

export default function NotFound() {
  return (
    <main className="site-shell not-found-page" role="main" aria-labelledby="not-found-title">
      <p className="eyebrow">
        <span className="eyebrow-line" />
        ERRO 404
      </p>
      <h1 id="not-found-title">
        Essa história não <span>existe.</span>
      </h1>
      <p>
        O usuário ou a tela solicitada não foi encontrado. Use um dos usuários
        fictícios conhecidos ou volte à página inicial.
      </p>
      <Link className="primary-route-link" href="/">
        Voltar ao início
      </Link>
    </main>
  );
}
