/**
 * Available lots — mapPolygon: SVG points in 0–100 viewBox (percent of plat image).
 * Aligned to images/plat-map.png (1088×1068, legend edition). Re-run scripts/sync-map-polygons.mjs after plat art changes.
 */
window.ETIENNE_LOTS = [
  { id: "A5", address: "9037 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.4, price: 599900, mapX: 43.9, mapY: 30.7, mapPolygon: "41.82,28.56 45.96,28.56 45.96,32.77 41.82,32.77", status: "available" },
  { id: "A10", address: "8953 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.57, price: 797000, mapX: 32.6, mapY: 19.3, mapPolygon: "29.78,16.85 35.48,16.85 35.48,21.82 29.78,21.82", status: "available" },
  { id: "A11", address: "8937 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.66, price: 797000, mapX: 35.5, mapY: 31.3, mapPolygon: "33.36,28.75 37.68,28.75 37.68,33.80 33.36,33.80", status: "available" },
  { id: "A14", address: "8628 W Chokecherry Ln", city: "Heber City", state: "UT", zip: "84032", acres: 0.62, price: 797000, mapX: 12.2, mapY: 39.7, mapPolygon: "9.93,37.27 14.52,37.27 14.52,42.04 9.93,42.04", status: "available" },
  { id: "A19", address: "9183 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 1.0, price: 999900, mapX: 19.8, mapY: 61.8, mapPolygon: "16.73,57.77 22.89,57.77 22.89,65.92 16.73,65.92", status: "available" },
  { id: "A21", address: "9157 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.84, price: 967100, mapX: 28.6, mapY: 64.6, mapPolygon: "25.74,61.52 31.43,61.52 31.43,67.60 25.74,67.60", status: "available" },
  { id: "A23", address: "9133 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.59, price: 837500, mapX: 30.4, mapY: 49.5, mapPolygon: "27.85,47.38 32.90,47.38 32.90,51.69 27.85,51.69", status: "available" },
  { id: "A24", address: "9117 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.62, price: 837500, mapX: 32.4, mapY: 56.7, mapPolygon: "30.15,54.78 34.56,54.78 34.56,58.71 30.15,58.71", status: "available" },
  { id: "A25", address: "9105 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.57, price: 837500, mapX: 31.5, mapY: 52.9, mapPolygon: "29.04,50.75 34.01,50.75 34.01,55.06 29.04,55.06", status: "available" },
  { id: "A26", address: "9091 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.55, price: 837500, mapX: 29.3, mapY: 46.5, mapPolygon: "26.84,44.38 31.71,44.38 31.71,48.60 26.84,48.60", status: "available" },
  { id: "A27", address: "9079 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.54, price: 837500, mapX: 28.1, mapY: 43.3, mapPolygon: "25.64,41.01 30.61,41.01 30.61,45.60 25.64,45.60", status: "available" },
  { id: "A28", address: "9067 S Juniper Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.65, price: 837500, mapX: 25, mapY: 37.1, mapPolygon: "22.52,34.55 27.48,34.55 27.48,39.61 22.52,39.61", status: "available" },
  { id: "A41", address: "8928 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.54, price: 716000, mapX: 22.3, mapY: 32, mapPolygon: "19.49,29.12 25.09,29.12 25.09,34.83 19.49,34.83", status: "available" },
  { id: "A43", address: "9000 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.58, price: 899900, mapX: 38.2, mapY: 32.8, mapPolygon: "36.21,30.52 40.17,30.52 40.17,35.11 36.21,35.11", status: "available" },
  { id: "A44", address: "9020 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.39, price: 899900, mapX: 40.4, mapY: 34.8, mapPolygon: "38.42,32.58 42.46,32.58 42.46,37.08 38.42,37.08", status: "available" },
  { id: "A45", address: "9034 S Meadow Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.4, price: 899900, mapX: 39.1, mapY: 36.8, mapPolygon: "37.80,35.40 40.90,35.40 40.90,39.00 37.80,39.00", status: "available" },
  { id: "B16", address: "8351 W Bristlecone Dr", city: "Heber City", state: "UT", zip: "84032", acres: 0.75, price: 878000, mapX: 38.8, mapY: 16.4, mapPolygon: "35.75,13.67 41.91,13.67 41.91,19.19 35.75,19.19", status: "available" },
  { id: "B18", address: "8425 W Chokecherry Ln", city: "Heber City", state: "UT", zip: "84032", acres: 0.85, price: 837500, mapX: 39.2, mapY: 21.7, mapPolygon: "37.22,17.42 41.18,17.42 41.18,25.94 37.22,25.94", status: "available" },
  { id: "B19", address: "8438 W Chokecherry Ln", city: "Heber City", state: "UT", zip: "84032", acres: 0.77, price: 748900, mapX: 25.4, mapY: 29.1, mapPolygon: "22.98,26.50 27.85,26.50 27.85,31.74 22.98,31.74", status: "available" },
  { id: "B26", address: "8604 W Chokecherry Ln", city: "Heber City", state: "UT", zip: "84032", acres: 0.66, price: 837500, mapX: 12.8, mapY: 35, mapPolygon: "9.93,32.96 15.63,32.96 15.63,37.08 9.93,37.08", status: "available" }
];