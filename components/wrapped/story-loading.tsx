export function StoryLoading() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="story-loading"
      role="status"
    >
      <div aria-hidden="true" className="story-loading-card">
        <div className="story-loading-user">
          <span className="story-loading-avatar" />
          <span className="story-loading-line story-loading-line--user" />
        </div>
        <div className="story-loading-content">
          <span className="story-loading-line story-loading-line--kicker" />
          <span className="story-loading-line story-loading-line--title" />
          <span className="story-loading-line story-loading-line--short" />
          <span className="story-loading-block" />
        </div>
        <span className="story-loading-line story-loading-line--footer" />
      </div>
      <p>Carregando história...</p>
    </div>
  );
}
