import * as THREE from "three";
import { PALETTE as P, SANS, SERIF } from "@/lib/palette";

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export function makeTexture(w: number, h: number, draw: Draw): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Fonts used on canvas textures must be loaded before drawing. */
export async function loadTextureFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return;
  await Promise.all([
    document.fonts.load(`300 100px ${SERIF}`, "FORM"),
    document.fonts.load(`500 100px ${SERIF}`, "YORA"),
    document.fonts.load(`italic 400 100px ${SERIF}`, "Create"),
    document.fonts.load(`italic 500 100px ${SERIF}`, "Aa"),
    document.fonts.load(`500 20px ${SANS}`, "STUDIO"),
  ]);
}

function spaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  spacing: number,
  align: "center" | "left" = "center",
) {
  ctx.textAlign = "left";
  const widths = [...text].map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (text.length - 1);
  let x = align === "center" ? cx - total / 2 : cx;
  [...text].forEach((c, i) => {
    ctx.fillText(c, x, y);
    x += widths[i] + spacing;
  });
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const posterFORM = () =>
  makeTexture(600, 840, (c, w, h) => {
    c.fillStyle = P.beige;
    c.fillRect(0, 0, w, h);
    c.fillStyle = P.ivory;
    c.beginPath();
    c.arc(w * 0.68, h * 0.34, 190, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = P.brown;
    c.lineWidth = 2;
    c.strokeRect(36, 36, w - 72, h - 72);
    c.fillStyle = P.brown;
    c.font = `300 250px ${SERIF}`;
    c.textAlign = "center";
    c.fillText("FORM", w / 2, h * 0.6);
    c.font = `500 20px ${SANS}`;
    spaced(c, "STUDIO · NO. 01", w / 2, h - 84, 6);
    c.fillRect(w / 2 - 30, h - 130, 60, 2);
  });

export const posterCREATE = () =>
  makeTexture(600, 840, (c, w, h) => {
    c.fillStyle = P.obsidian;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = P.gold;
    c.lineWidth = 2;
    c.strokeRect(36, 36, w - 72, h - 72);
    c.strokeRect(52, 52, w - 104, h - 104);
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#8c7350");
    g.addColorStop(0.5, "#e6cfa3");
    g.addColorStop(1, "#c5a77b");
    c.fillStyle = g;
    c.font = `italic 400 190px ${SERIF}`;
    c.textAlign = "center";
    c.fillText("Create", w / 2, h * 0.52);
    c.font = `500 18px ${SANS}`;
    c.fillStyle = P.stone;
    spaced(c, "DESIGN BEYOND ORDINARY", w / 2, h - 96, 5);
  });

export const posterYORA = () =>
  makeTexture(600, 840, (c, w, h) => {
    c.fillStyle = P.brown;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(232,185,155,0.1)";
    c.beginPath();
    c.arc(w * 0.5, h * 0.9, 300, Math.PI, 0);
    c.fill();
    c.fillStyle = P.ivory;
    c.font = `500 150px ${SERIF}`;
    spaced(c, "YORA", w / 2, h * 0.46, 18);
    c.fillStyle = P.gold;
    c.fillRect(w / 2 - 40, h * 0.52, 80, 2);
    c.font = `500 17px ${SANS}`;
    spaced(c, "CREATIVE & DIGITAL DESIGN", w / 2, h * 0.58, 5);
  });

export const posterIDEAS = () =>
  makeTexture(600, 840, (c, w, h) => {
    c.fillStyle = P.ivory;
    c.fillRect(0, 0, w, h);
    c.fillStyle = P.obsidian;
    c.textAlign = "left";
    c.font = `500 112px ${SERIF}`;
    c.fillText("IDEAS", 56, 250);
    c.font = `italic 400 112px ${SERIF}`;
    c.fillStyle = "#8c7350";
    c.fillText("into", 56, 370);
    c.fillStyle = P.obsidian;
    c.font = `500 112px ${SERIF}`;
    c.fillText("IDENTITY", 56, 490);
    c.fillStyle = P.gold;
    c.fillRect(56, 550, 120, 3);
    c.fillStyle = P.stone;
    c.font = `500 16px ${SANS}`;
    spaced(c, "YORA — 2026", 56, h - 70, 5, "left");
  });

export const brandBoard = () =>
  makeTexture(900, 620, (c, w, h) => {
    c.fillStyle = P.ivory;
    c.fillRect(0, 0, w, h);
    // logo tile
    c.fillStyle = P.obsidian;
    c.fillRect(40, 40, 330, 330);
    c.fillStyle = P.gold;
    c.font = `500 170px ${SERIF}`;
    c.textAlign = "center";
    c.fillText("Y.", 205, 250);
    // swatches
    const sw = [P.obsidian, P.brown, P.gold, P.beige, P.stone, P.ivory];
    sw.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(400 + (i % 3) * 150, 40 + Math.floor(i / 3) * 175, 135, 160);
      if (col === P.ivory) {
        c.strokeStyle = P.stone;
        c.lineWidth = 1;
        c.strokeRect(400.5 + (i % 3) * 150, 40.5 + Math.floor(i / 3) * 175, 135, 160);
      }
    });
    c.fillStyle = P.brown;
    c.font = `italic 500 120px ${SERIF}`;
    c.textAlign = "left";
    c.fillText("Aa", 44, 520);
    c.font = `500 17px ${SANS}`;
    spaced(c, "BRAND GUIDELINES · V1.0", 400, 440, 4, "left");
    c.fillStyle = P.gold;
    c.fillRect(400, 466, 450, 2);
    c.fillStyle = P.stone;
    c.fillRect(400, 500, 300, 8);
    c.fillRect(400, 524, 380, 8);
  });

export const paletteCard = () =>
  makeTexture(360, 640, (c, w, h) => {
    const cols: [string, string][] = [
      [P.obsidian, "080808"],
      [P.brown, "38251F"],
      [P.gold, "C5A77B"],
      [P.beige, "E8B99B"],
      [P.stone, "99958D"],
      [P.ivory, "F4F0E8"],
    ];
    const sh = (h - 80) / cols.length;
    c.fillStyle = P.ivory;
    c.fillRect(0, 0, w, h);
    cols.forEach(([col, hex], i) => {
      c.fillStyle = col;
      c.fillRect(0, i * sh, w, sh);
      c.fillStyle = col === P.ivory || col === P.beige || col === P.gold ? P.obsidian : P.ivory;
      c.font = `500 20px ${SANS}`;
      c.textAlign = "left";
      c.fillText(`#${hex}`, 24, i * sh + sh / 2 + 7);
    });
    c.fillStyle = P.obsidian;
    c.font = `500 16px ${SANS}`;
    spaced(c, "YORA PALETTE", 24, h - 30, 4, "left");
  });

export const typeComp = () =>
  makeTexture(640, 640, (c, w, h) => {
    c.fillStyle = P.obsidian;
    c.fillRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 80, w, h);
    g.addColorStop(0, "#8c7350");
    g.addColorStop(0.5, "#e6cfa3");
    g.addColorStop(1, "#8c7350");
    c.fillStyle = g;
    c.font = `italic 500 360px ${SERIF}`;
    c.textAlign = "center";
    c.fillText("Aa", w / 2, h * 0.62);
    c.fillStyle = P.stone;
    c.font = `500 17px ${SANS}`;
    spaced(c, "CORMORANT  ×  INTER", w / 2, h - 60, 6);
    c.fillStyle = P.gold;
    c.fillRect(48, 48, 60, 2);
  });

export const sketchSheet = (seed = 7) =>
  makeTexture(560, 760, (c, w, h) => {
    const rnd = seeded(seed);
    c.fillStyle = "#F1EADB";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(90,70,50,0.12)";
    for (let x = 40; x < w; x += 40) for (let y = 40; y < h; y += 40) c.fillRect(x, y, 2, 2);
    c.strokeStyle = "rgba(56,37,31,0.7)";
    c.lineWidth = 2;
    c.lineCap = "round";
    const wob = () => (rnd() - 0.5) * 3;
    // bottle silhouette
    const stroke = (pts: [number, number][]) => {
      c.beginPath();
      pts.forEach(([x, y], i) => (i ? c.lineTo(x + wob(), y + wob()) : c.moveTo(x, y)));
      c.stroke();
    };
    stroke([[200, 220], [200, 180], [230, 160], [330, 160], [360, 180], [360, 220]]);
    stroke([[160, 260], [160, 540], [180, 580], [380, 580], [400, 540], [400, 260], [360, 220], [200, 220], [160, 260]]);
    stroke([[160, 300], [400, 300]]);
    c.strokeStyle = "rgba(197,167,123,0.9)";
    c.beginPath();
    c.arc(280, 150, 92, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "rgba(56,37,31,0.45)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(280, 420, 90, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(280, 120);
    c.lineTo(280, 640);
    c.stroke();
    c.font = `italic 400 34px ${SERIF}`;
    c.fillStyle = "rgba(56,37,31,0.75)";
    c.textAlign = "left";
    c.fillText("study no. 4 — form", 60, 680);
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(60, 710 + i * 10);
      c.lineTo(60 + 140 + rnd() * 160, 710 + i * 10);
      c.stroke();
    }
  });

export const laptopScreen = () =>
  makeTexture(900, 560, (c, w, h) => {
    c.fillStyle = "#121110";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#1b1917";
    c.fillRect(0, 0, w, 36);
    ["#e8b99b", "#c5a77b", "#99958d"].forEach((col, i) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(24 + i * 22, 18, 6, 0, Math.PI * 2);
      c.fill();
    });
    c.fillStyle = "#1b1917";
    c.fillRect(0, 36, 70, h - 36);
    c.fillStyle = P.gold;
    for (let i = 0; i < 6; i++) c.fillRect(22, 70 + i * 54, 26, 26);
    c.fillStyle = "#252220";
    c.fillRect(90, 56, w - 330, h - 76);
    // artboard
    c.fillStyle = P.beige;
    c.fillRect(250, 90, 230, 330);
    c.fillStyle = P.brown;
    c.font = `300 84px ${SERIF}`;
    c.textAlign = "center";
    c.fillText("FORM", 365, 280);
    c.fillStyle = P.ivory;
    c.beginPath();
    c.arc(420, 160, 38, 0, Math.PI * 2);
    c.fill();
    // inspector
    c.fillStyle = "#1b1917";
    c.fillRect(w - 220, 36, 220, h - 36);
    c.fillStyle = P.stone;
    for (let i = 0; i < 7; i++) c.fillRect(w - 200, 70 + i * 38, 120 + (i % 3) * 30, 8);
    [P.gold, P.beige, P.brown, P.ivory].forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(w - 200 + i * 46, h - 110, 36, 36);
    });
  });
