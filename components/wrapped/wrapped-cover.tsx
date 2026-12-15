import { featuredWrapped } from "@/lib/mock-data";

export function WrappedCover() {
  return (
    <article aria-label="Capa fictícia do Wrapped de Lina Costa" className="cover-card">
      <div className="cover-orbit cover-orbit--one" aria-hidden="true" />
      <div className="cover-orbit cover-orbit--two" aria-hidden="true" />
      <div className="cover-topline">
        <span>GITHUB</span>
        <span className="cover-star" aria-hidden="true">
          ✳
        </span>
        <span>WRAPPED</span>
      </div>
      <div className="cover-profile">
        <span className="avatar cover-avatar">{featuredWrapped.initials}</span>
        <span className="cover-username">@{featuredWrapped.username}</span>
        <span className="cover-display-name">{featuredWrapped.displayName}</span>
      </div>
      <div className="cover-year">{featuredWrapped.year}</div>
      <div className="cover-title">
        <span>SEU ANO EM</span>
        <strong>código.</strong>
      </div>
      <div aria-hidden="true" className="contribution-mosaic">
        {featuredWrapped.activity.map((level, index) => (
          <span
            className={`heat-cell heat-cell--${level}`}
            key={`${level}-${index}`}
          />
        ))}
      </div>
      <div className="cover-footer">
        <span>IDEIAS QUE VIRARAM REALIDADE</span>
        <span>2026 / 01</span>
      </div>
    </article>
  );
}
