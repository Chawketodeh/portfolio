export function HeroSceneFallback({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "scene-fallback scene-fallback--compact" : "scene-fallback"} aria-hidden="true">
      <div className="scene-orbit scene-orbit--one" />
      <div className="scene-orbit scene-orbit--two" />
      <div className="scene-core">
        <span>01</span>
        <i />
      </div>
      <div className="scene-node scene-node--one" />
      <div className="scene-node scene-node--two" />
      <div className="scene-node scene-node--three" />
      <div className="scene-node scene-node--four" />
    </div>
  );
}
