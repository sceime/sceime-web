/** Dibuja un engranaje (path SVG) centrado en 0,0. */
export function gearPath(teeth: number, r: number, depth: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const ang = [a, a + step * 0.18, a + step * 0.48, a + step * 0.66];
    const rad = [r, r + depth, r + depth, r];
    ang.forEach((t, j) => pts.push(`${(Math.cos(t) * rad[j]).toFixed(1)},${(Math.sin(t) * rad[j]).toFixed(1)}`));
  }
  return `M${pts.join("L")}Z`;
}
