import Link from "next/link";

export default function NotFound() {
  return (
    <main className="site-shell not-found-page">
      <p className="eyebrow">
        <span className="eyebrow-line" />
        ERRO 404
      </p>
      <h1>
        Essa história não <span>existe.</span>
      </h1>
      <p>
        A rota não foi encontrada ou o número da tela está fora do intervalo de
        1 a 5.
      </p>
      <Link className="primary-route-link" href="/">
        Voltar ao início
      </Link>
    </main>
  );
}
