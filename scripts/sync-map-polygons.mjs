/**
 * Derive mapPolygon (0–100 viewBox) from images/plat-map.png light-tan available parcels.
 * Run: node scripts/sync-map-polygons.mjs
 */
import fs from "fs";
import { PNG } from "pngjs";

const png = PNG.sync.read(fs.readFileSync("images/plat-map.png"));
const W = png.width;
const H = png.height;

function isAvail(r, g, b) {
  if (r > 245 && g > 245 && b > 245) return false;
  if (r < 195 || g < 175 || b < 145) return false;
  return r > 200 && g > 180 && b > 155 && r - b < 85 && g > b + 8;
}

const visited = new Uint8Array(W * H);
const comps = [];

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const idx = y * W + x;
    if (visited[idx]) continue;
    const i = idx << 2;
    if (!isAvail(png.data[i], png.data[i + 1], png.data[i + 2])) continue;

    let minX = x;
    let maxX = x;
    let minY = y;
    let maxY = y;
    const stack = [[x, y]];
    visited[idx] = 1;

    while (stack.length) {
      const [cx, cy] = stack.pop();
      minX = Math.min(minX, cx);
      maxX = Math.max(maxX, cx);
      minY = Math.min(minY, cy);
      maxY = Math.max(maxY, cy);
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (visited[n]) continue;
        const j = n << 2;
        if (!isAvail(png.data[j], png.data[j + 1], png.data[j + 2])) continue;
        visited[n] = 1;
        stack.push([nx, ny]);
      }
    }

    const area = (maxX - minX + 1) * (maxY - minY + 1);
    if (area < 500) continue;

    comps.push({
      cx: ((minX + maxX) / 2 / W) * 100,
      cy: ((minY + maxY) / 2 / H) * 100,
      mapPolygon: `${(minX / W * 100).toFixed(2)},${(minY / H * 100).toFixed(2)} ${(maxX / W * 100).toFixed(2)},${(minY / H * 100).toFixed(2)} ${(maxX / W * 100).toFixed(2)},${(maxY / H * 100).toFixed(2)} ${(minX / W * 100).toFixed(2)},${(maxY / H * 100).toFixed(2)}`,
    });
  }
}

console.log(JSON.stringify({ size: `${W}x${H}`, parcelCount: comps.length, comps }, null, 2));