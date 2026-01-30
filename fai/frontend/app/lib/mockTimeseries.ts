export type Point = { t: number; price: number };

function mulberry32(a: number) {
  return function () {
    var t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateMockSeries(seed: string | number, points = 90): Point[] {
  const s = typeof seed === "number" ? seed : Array.from(String(seed)).reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = mulberry32(s);
  let base = 100 + rand() * 200;
  const out: Point[] = [];
  for (let i = 0; i < points; i++) {
    const noise = (rand() - 0.5) * (base * 0.03);
    const trend = Math.sin(i / 8) * (base * 0.02);
    base = Math.max(1, base + noise + trend * 0.1);
    out.push({ t: Date.now() - (points - i) * 1000 * 60 * 60 * 24, price: Math.round(base * 100) / 100 });
  }
  return out;
}

