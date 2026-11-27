export interface PerimeterPoint {
  x: number;
  y: number;
}

/**
 * Điểm trên viền hình chữ nhật (lề m) ứng với phân số s ∈ [0,1), đi theo chiều kim đồng hồ
 * bắt đầu từ góc trên-trái: phải → xuống → trái → lên.
 */
export function perimeterPoint(W: number, H: number, m: number, s: number): PerimeterPoint {
  const w = W - 2 * m;
  const h = H - 2 * m;
  const P = 2 * (w + h);
  let d = ((s % 1) + 1) % 1;
  d *= P;

  if (d <= w) return { x: m + d, y: m };
  d -= w;
  if (d <= h) return { x: W - m, y: m + d };
  d -= h;
  if (d <= w) return { x: W - m - d, y: H - m };
  d -= w;
  return { x: m, y: H - m - d };
}
