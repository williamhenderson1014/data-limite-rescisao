type Props = { tamanho?: number };

const base = (t: number) => ({
  width: t,
  height: t,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function Sentinela({ tamanho = 26 }: Props) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.6 4.8 5.4v6.1c0 4.4 2.9 8.3 7.2 9.9 4.3-1.6 7.2-5.5 7.2-9.9V5.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.4" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 6.4v2.4M12 14v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Relogio({ tamanho = 19 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6V12l3 1.8" />
    </svg>
  );
}

export function Documento({ tamanho = 19 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <path d="M13.6 3.2H7.4a1.6 1.6 0 0 0-1.6 1.6v14.4a1.6 1.6 0 0 0 1.6 1.6h9.2a1.6 1.6 0 0 0 1.6-1.6V7.8Z" />
      <path d="M13.6 3.2v4.6h4.6M9 13h6M9 16.4h4" />
    </svg>
  );
}

export function Etiqueta({ tamanho = 19 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <path d="M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4z" />
      <path d="M15 15h2v2h-2zM18.6 15h1.4M15 18.6v1.4M18.4 18.4h1.6" />
    </svg>
  );
}

export function Sino({ tamanho = 19 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <path d="M17.6 15.4V10.6a5.6 5.6 0 1 0-11.2 0v4.8L4.8 17.8h14.4Z" />
      <path d="M10.2 20.4a2 2 0 0 0 3.6 0" />
    </svg>
  );
}

export function Confere({ tamanho = 14 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <path d="M4.8 12.4 9.6 17l9.6-10" strokeWidth={1.8} />
    </svg>
  );
}

export function Espera({ tamanho = 14 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" strokeDasharray="2.6 3.4" />
    </svg>
  );
}

export function Seta({ tamanho = 15 }: Props) {
  return (
    <svg {...base(tamanho)} aria-hidden="true">
      <path d="M5 12h13M13 6.6 18.4 12 13 17.4" />
    </svg>
  );
}

export function Codigo({ tamanho = 92 }: Props) {
  const n = 21;
  const grade: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));

  const localizador = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y += 1) {
      for (let x = 0; x < 7; x += 1) {
        const borda = x === 0 || x === 6 || y === 0 || y === 6;
        const nucleo = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        grade[oy + y][ox + x] = borda || nucleo;
      }
    }
  };

  localizador(0, 0);
  localizador(n - 7, 0);
  localizador(0, n - 7);

  for (let i = 8; i < n - 8; i += 1) {
    grade[6][i] = i % 2 === 0;
    grade[i][6] = i % 2 === 0;
  }

  const reservado = (x: number, y: number) =>
    (x < 9 && y < 9) || (x > n - 9 && y < 9) || (x < 9 && y > n - 9) || x === 6 || y === 6;

  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      if (reservado(x, y)) continue;
      grade[y][x] = ((x * 7 + y * 13 + ((x * y) % 5)) % 3) % 2 === 0;
    }
  }

  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox={`0 0 ${n} ${n}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {grade.map((linha, y) =>
        linha.map((cheio, x) =>
          cheio ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null,
        ),
      )}
    </svg>
  );
}
