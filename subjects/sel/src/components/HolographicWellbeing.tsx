interface HolographicWellbeingProps {
  variant: 'brain' | 'heart';
  label: string;
}

const heartPoints = Array.from({ length: 225 }, (_, index) => {
  const column = index % 15;
  const row = Math.floor(index / 15);
  return { x: column * 6.25 + 6.25, y: row * 6.25 + 6.25, index };
}).filter((point) => {
  const x = (point.x - 50) / 41;
  const y = (50 - point.y) / 41;
  return Math.pow(x * x + y * y - 1, 3) - x * x * Math.pow(y, 3) <= 0;
});

const brainPoints = Array.from({ length: 225 }, (_, index) => {
  const column = index % 15;
  const row = Math.floor(index / 15);
  const x = (column - 7) / 6.1;
  const y = (row - 7) / 5.4;
  const inShape = x * x + y * y <= 1 && !(Math.abs(x) < .12 && y > .48);
  return { x: column * 6.25 + 6.25, y: row * 6.25 + 6.25, index, inShape };
}).filter((point) => point.inShape);

export default function HolographicWellbeing({ variant, label }: HolographicWellbeingProps) {
  const points = variant === 'heart' ? heartPoints : brainPoints;
  const outline = variant === 'heart'
    ? 'M50 88 C40 78 10 57 10 33 C10 12 36 7 50 27 C64 7 90 12 90 33 C90 57 60 78 50 88 Z'
    : 'M50 18 C43 7 29 10 25 20 C14 20 9 31 13 40 C3 48 7 63 16 67 C13 79 26 88 36 83 C41 91 50 86 50 78 C50 86 59 91 64 83 C74 88 87 79 84 67 C93 63 97 48 87 40 C91 31 86 20 75 20 C71 10 57 7 50 18 Z';

  return (
    <div className={`hologram hologram-${variant}`} aria-hidden="true">
      <div className="hologram-aura" />
      <div className="hologram-grid" />
      <div className="hologram-figure">
        <svg className="hologram-outline" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path className="hologram-contour" d={outline} pathLength={100} />
          {variant === 'brain' && (
            <path className="hologram-folds" d="M50 18 V78 M25 20 C22 30 29 36 36 35 M13 40 C24 37 31 43 29 51 M16 67 C29 70 37 64 36 56 M36 83 C32 76 35 71 42 70 M75 20 C78 30 71 36 64 35 M87 40 C76 37 69 43 71 51 M84 67 C71 70 63 64 64 56 M64 83 C68 76 65 71 58 70" />
          )}
          <path className="hologram-contour-trace" d={outline} pathLength={100} />
        </svg>
        {points.map((point) => (
          <span
            key={point.index}
            className="hologram-point"
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              animationDelay: `${-(point.index % 13) * 0.17}s`,
            }}
          />
        ))}
        <span className="hologram-orbit hologram-orbit-one" />
        <span className="hologram-orbit hologram-orbit-two" />
        <span className="hologram-scan" />
      </div>
      <div className="hologram-base">
        <span />
        <span />
        <span />
      </div>
      <div className="hologram-label">{label}</div>
    </div>
  );
}
