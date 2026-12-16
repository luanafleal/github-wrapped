import Link from "next/link";
import { GithubUserForm } from "@/components/home/github-user-form";
import { PopularWrappeds } from "@/components/home/popular-wrappeds";
import {
  StoryPlayer,
  StoryPreviewProgress,
} from "@/components/wrapped/story-player";
import { WrappedCover } from "@/components/wrapped/wrapped-cover";

export default function HomePage() {
  return (
    <div className="site-shell" id="inicio">
      <header className="topbar">
        <Link aria-label="GitHub Wrapped, início" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            github<span>wrapped</span>
          </span>
        </Link>
        <div className="topbar-note">
          <span aria-hidden="true" className="live-dot" />
          SUA TEMPORADA DE CÓDIGO, EM HISTÓRIAS
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              A RETROSPECTIVA DO SEU GITHUB
            </p>
            <h1 id="hero-title">
              Seu ano
              <br />
              em código.
              <br />
              <span>Do seu jeito.</span>
            </h1>
            <p className="hero-description">
              Um ano de ideias, commits e coisas incríveis que você colocou no
              mundo. Tudo isso merece mais do que uma planilha.
            </p>

            <GithubUserForm />

            <div className="hero-footnote">
              <span aria-hidden="true" className="footnote-sparkle">
                ✳
              </span>
              <span>Uma retrospectiva. Muitas histórias para contar.</span>
            </div>
          </div>

          <div
            aria-label="Prévia fictícia da capa e de uma história do GitHub Wrapped"
            className="preview-stage"
            role="group"
          >
            <div className="stage-label">
              <span>UM GOSTINHO DO SEU WRAPPED</span>
              <span className="stage-index">01 — 05</span>
            </div>
            <div className="showcase">
              <WrappedCover />
              <StoryPlayer progressIndicator={<StoryPreviewProgress />} />
            </div>
            <p className="stage-caption">
              <span aria-hidden="true" className="caption-arrow">
                ↗
              </span>
              Feito para ser visto. E revisto.
            </p>
          </div>
        </section>

        <PopularWrappeds />
      </main>

      <footer className="site-footer">
        <span>GITHUB WRAPPED</span>
        <span>FEITO COM CÓDIGO &amp; UM POUCO DE ✳</span>
      </footer>
    </div>
  );
}
