// Convert oklch(l c h) to a hex color string
export function oklchToHex(l, c, h) {
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const lc = l_ * l_ * l_;
  const mc = m_ * m_ * m_;
  const sc = s_ * s_ * s_;

  const rLin = 4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc;
  const gLin = -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc;
  const bLin = -0.0041960863 * lc - 0.7034186147 * mc + 1.707614701 * sc;

  const toSRGB = (x) => {
    const clamped = Math.max(0, Math.min(1, x));
    const v = clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
    return Math.round(v * 255);
  };

  const ri = toSRGB(rLin);
  const gi = toSRGB(gLin);
  const bi = toSRGB(bLin);

  return `#${ri.toString(16).padStart(2, '0')}${gi.toString(16).padStart(2, '0')}${bi.toString(16).padStart(2, '0')}`;
}

// Returns hex color with opacity as rgba string
export function oklchToRgba(l, c, h, alpha) {
  const hex = oklchToHex(l, c, h);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// Hex gradient colors for a given hue
export function hueGradient(hue) {
  return {
    from:   oklchToHex(0.72, 0.2,  hue),
    to:     oklchToHex(0.45, 0.15, hue),
    stroke: oklchToHex(0.85, 0.15, hue),
    base:   oklchToHex(0.62, 0.18, hue),
    dark:   oklchToRgba(0.3, 0.1,  hue, 0.4),
  };
}
