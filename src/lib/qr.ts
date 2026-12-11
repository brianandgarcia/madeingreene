// Draws a styled QR code onto a canvas. Shared by the free tools.
import qrcode from "qrcode-generator";

(qrcode as unknown as { stringToBytes: (s: string) => number[] }).stringToBytes = (s: string) =>
  Array.from(new TextEncoder().encode(s));

export interface QROptions {
  /** Dot color. */
  fg: string;
  /** Corner (finder) color. */
  eye: string;
  /** Background color behind the code and its quiet zone. */
  bg: string;
  dot?: "square" | "rounded" | "dots";
  eyeStyle?: "square" | "rounded" | "circle";
  /** Quiet zone in modules. Scanners want 4; 2 is fine on a plain card. */
  quiet?: number;
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draws the code in a size × size square whose top-left corner is (x, y). Throws if the text is too long. */
export function drawQR(ctx: CanvasRenderingContext2D, text: string, x0: number, y0: number, size: number, o: QROptions) {
  const qr = qrcode(0, "M");
  qr.addData(text, "Byte");
  qr.make();
  const N = qr.getModuleCount();
  const q = o.quiet ?? 4;
  const c = size / (N + 2 * q);
  const ox = x0 + q * c;
  const oy = y0 + q * c;
  const dot = o.dot ?? "rounded";
  const eyeStyle = o.eyeStyle ?? "rounded";

  ctx.fillStyle = o.bg;
  ctx.fillRect(x0, y0, size, size);

  const inFinder = (r: number, col: number) => (r < 7 && col < 7) || (r < 7 && col >= N - 7) || (r >= N - 7 && col < 7);
  ctx.fillStyle = o.fg;
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      if (!qr.isDark(r, col) || inFinder(r, col)) continue;
      const x = ox + col * c;
      const y = oy + r * c;
      if (dot === "square") ctx.fillRect(x, y, c + 0.5, c + 0.5);
      else if (dot === "dots") {
        ctx.beginPath();
        ctx.arc(x + c / 2, y + c / 2, c * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else {
        rr(ctx, x + c * 0.04, y + c * 0.04, c * 0.92, c * 0.92, c * 0.32);
        ctx.fill();
      }
    }
  }

  for (const [r, col] of [[0, 0], [0, N - 7], [N - 7, 0]]) {
    const x = ox + col * c;
    const y = oy + r * c;
    const layers: [number, string][] = [[0, o.eye], [1, o.bg], [2, o.eye]];
    for (const [inset, fill] of layers) {
      ctx.fillStyle = fill;
      const s = (7 - 2 * inset) * c;
      if (eyeStyle === "circle") {
        ctx.beginPath();
        ctx.arc(x + 3.5 * c, y + 3.5 * c, s / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        rr(ctx, x + inset * c, y + inset * c, s, s, eyeStyle === "rounded" ? [2, 1.4, 0.9][inset] * c : 0);
        ctx.fill();
      }
    }
  }
}

export function luminance(hex: string) {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function contrast(a: string, b: string) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
