'use client';
import {
  cn2
} from "./chunk-8f5m16cv.js";

// src/lib/dither/blue-noise.ts
var BLUE_NOISE_64_BASE64 = "zm/4kdZU8R2/FqUD5EeIEeE+y/5RMJm4h0/XnPd+IaT/eZE53CbzO8UMZNohqUIUnOZErtkGwDVz" + "plwBQGqxTAVbvBaBKM+LYes9dphj+bRYkGkdsNcDbc4Sd2AO3FnRQxzlp1p9EabYhjSWU+2HwVsK" + "azN+oluX1Sa7fOCdJYThmDPoZaJGri/Yhc0qwhl11irrmzx29Eky8K9BvDSICpfFZwe3z49NKHP5" + "vwdvMvh50Jf1GspD6AqI9TTOVvS5IXutSsQI+W8RVLUN7jqkSQCpUwzJix/An4Qo55Vt9axSLIX2" + "SDHvaOSzHEaj4h2sSim1VON3KWuqSGcakA1wPVP7DdR2O4jB555CbYtd0ZPyw4TeYqxV5GMY0lEC" + "yCVm2OuhHnabFsICWYzNfmC9jhHeggE8k7b6F8TdsU7HqNmfZ5Al7LQaXCt//CPcsx97MGpBI/Yz" + "D5U/u3KmgutGtw8+XL3XVat9PaXrNhDZQFrvZ6fDY9IOf1qXOnn9MIMS0rs4X51P45bTBcSqSwj4" + "WuEPvJx7wtlr/g3bMF4YmXONzn8FN/okzeBuJmb+lSXMnC5F+COiTtsq8B2hCWXnRXUa8MkEgTK2" + "SnU5ZpmDxESih9ZRGESlgiiYSvOswt8y/SCw5JRjiEYLkcarT7RyBH7YE3WK6DS9jG7OW9q6kyqr" + "iktyr/5qEd6R7xnmLWsXuCv6cLPuAlPOsncgiT8NYaBSbkTGFOi6V/UdfAzmOfLCT7LhVQprp0gE" + "tkKAH1H4XOMQ2T8hochdJa/MV6jX7nldBzaRYcg55WMK0Vjseta+Cu4keK4wc6Q31kbDhl6oImmP" + "Np7K/hnX7ZIv9J3MAb41o49ev4U1935FDok8BJNBzZ++3iaIohuA+J4ut5QiQomo2ZpN0xDsg2Og" + "K9sSkz/7Br4feDuEYSRzqwxsO34cas8o8RXjUAGgwHD10GOyJeKARxJ1+1u8NUnBawVP+XLOWTkD" + "/2GSJLgA+nCuUOK3fdVK71u2m8hKvedZ1q7pjvlJgLFCcJTVZeUsmh19/1MOZvSqy0AJ643aFIfg" + "o8YyEfGEabU0x0faVpMbzDFsDVgsqonTAC72Dok9GJEmTacOu2UGns0orzwZWbZHxjSiwpAvVxiT" + "sW0iqlf1Pxpij7Elw5cb6Wx9ojPmRYP2oMfpl2cTQehxU6bbZsD+dNE3hSXsx1T7DXjyjNd36hKL" + "bO0e03rpZNdLy3gwmnO33EnleEHXVacH4xTOabQKYCOGPRr5y4GvldUheTGgRAVfwuBxQJIuhWG8" + "S6QFOKlc0QFIrD2auyEznwHwvQzQKoECoV4L9y2EQLpYhSKb7b5I3rJ3u08qXhU8uvEM4oGz7xlW" + "nNIbs9k54xbLbPeRKOWzhWHgC035f+Jdh0Zm7U+u/DbIi6tvwfCVMPzETzJ7lwRWLpwJ4L/9bYxb" + "l8lSK5JCrQP0XncTpo4qgFYevHRPMfsWwHGKqRI/tB7ZohaSaCNy6Uch1A5gHnSmA27fF8fsa8/0" + "jXSgSAjRJD9sEt54/M4ziUTD709o/bXhRdUTncl5lyzxNtFpx5P/NnvLOrrYnhC2aJpO2rLqR8+R" + "sV84p4UUQWIwHNl8nOqz96G+YA2AZ7fhKZIA0juWCqqF8mcIQ9pVsANY7ilQbgazVPUIRIRZ3jH+" + "gTuMF2Y28ieH/0sjt+epx+xYsDNRAYQ3IJg95SGfC1yscrsfXnkpVTi96qMcbuaPpHoVrdGW6SmM" + "Y8HzH43JAq4mxeGhfxFVyQd525JUA4JAjhTFddBj2lHKqb9T9nrWNvVJnfHJ5LOTIlmEudA9Ike7" + "34U+XRp03akScjyoSnnpXXEJUNi6luGpZcEybtMnt/dk5COmGY/yel0VkDFKxYkX2YEOPWkF/XfU" + "L00Qgsj7ZDUP87bWoTVKzZTnvWMX00CX+LAjP20vGkL3DqDyUXULozx9/0iyCSvoz2/drxFopSpS" + "wqaMTMsYq+eW9KlZBpHFoGoqUgB+/R5bLQj5iaMbvy+IZfXEg+qUWn60GY/dMM2UWLwv3nKjiEYI" + "mif+Vee4buse3C2fX0IBc2Iu3Xco6EV/zI3svmWu4X2bzjdY7X1M4ACfFVC00iThSjbFXK1JFtYF" + "imbIOx+17l58wI81EJU4Wn+/cPWOu9scwUOdtFcK+hisPSSaC0C6TWolr9gNaqrIWt12OgRsyJft" + "ewH7g+lvm/FNEflZc8gzqQVF3nrO+60Z6QozzyRJoIXrFc+H2aZdcdpQ54tt1RXyxXVElP4eQo4p" + "nPyriy8QaLsonWIttTwgwICf45YWUPHRb6EkTAJplEmvhVepe/8HVGs6I3RBLbkHecc0+CanjAKe" + "Ibwz03Tvtg9OzV30pFLgQdAaxlPirGLYMAVC03eNHVv2w4e74jrSYPEP5GU2u9SP+MCZ78qK96Ib" + "WrGDXzfdTuxgfqEHYjfYfh0/uIAgq41t8IYGcZAPR7GI/KgrvTywDDZgnil8vyGbQ8YWmHUqrU0C" + "YhVQI2REvd8TRu+3aMqJC8RN34bAV5jicQrZN/YITK81pf0px+pswV0U3GjqlXjL7hdV9glr3H4o" + "sNpI7huD5K564JvqMI5rmswJfxstpjz0G7An+harLPCRxmR7vhjhX9RDf1iVGyx9SJ0CUtUhRW+x" + "142qMrlP+YpcCcRnoi7VObgOctMB/jmrWOWU+m3TWZduRJJ1ScFeQhOhVOqSdiSWFbfzOtuy6MqI" + "9y+EquGQDT5zS+6VAG8746t9PvNWHIxcyUyugVUjeNIyTK8Rgrgw78kN5tQBgrD/KtIdPrfMUuNt" + "AKNSDG0gOrFwwQlbMf3AJMsXX9a+HZYs0xmRynCm+yyXHui53ZYVu2TdJ0jmBH1UtTdooCDgb0mI" + "qmf6CYKsNc92jD70p1zfGUzzo9CBYZrleziig+9Va/1LvQ3qRgV90T5lEkhp+IMDnMqOYqPcIJyG" + "9FPMOJm/A+MtTKMm8WAd5sJmlcgKesuZKm0bRq0EUrP7J0sUzJ0EqGCBKrjYaar2jaXILqk/6nM4" + "/xi/QV7REym4jWIX61h3wZBr10WZtkwn1hpOiv9AY+eLuPAv3IsSa8DddbQ6h+E02p5UjRYwVgnf" + "fxrVXL8hU614K5TorXNK3gf1fqE11Q/zGbx8Bob8oXztNbcmpwO+Tw18ZsNC55hZBpAl7VIas2oU" + "8zrix7F0OlLtjgykh9YGyfJsCDT8g6UxT88etIxGrVo57skzXQu/klfmctKAON2Vzxakdh85rvRI" + "0WXCefZGzXOaXYEe68CeajHNRPNokTtQtIpWxhBkvZNvQPhjKeJzphNq4K9FLGcGmxhM9p8eXfw0" + "U/DRgMkve6cNnSyRAK0kvQf/SJUoAbT8el0ZLt6jFM8m45k91OkSqd0GfM2SIsRTniB10vms28Vh" + "tS5sykSuhLcHYaIUaeUf/EHKXeaCUdU0p2/QX+VNHqjE6IC5W3vrRHW3HnpJKFzAlk+2C/5/1z/r" + "ixNKgTwliN8Q6osFaCHflyr6T5O6Vopw3B2jOe5oi90QOYPFcpQ8CZpBDvwglK0GWvSPsf2GNR3x" + "OGpKLJMBvVWdwg1y7EeceD68oe3HSnC+O9oCzzqsCLZNdMYOsiBXu+yjEy7h0GuzVdRvwzRl38Ev" + "ZwLKbeOkd9Od5a5f9W4j5GH0pcsAslnPFVR8OY8T5FqlhSjiZO81jfkrhkX2lnokUfmuhVAm9Yws" + "oEvvhhWbTdalQBRRyARXH4MRwzmohzYbilQzafEgh/ss2gz1soAcarVLfBeY0hRgqNxwxQNB1Zlk" + "QATsvhJ05AS2HMxBeOgjgfCbuiuO7LTOQ3neDtS5otgjv5XTN6thnLdnUZ4vyfcM6cSoQ3e55QdU" + "nzHisnENudx6nl+UNcdjfJZb9rURxlgweWT6R3MxY/olmV5HeAZB6H8VTnbjG0N/0yLndkmaOZJY" + "Lf5VJ5Q9yh1kjFLzN4kcyytF2q9O+DzcKaE2aZGo3hzSEazYCaePULXpJ/+VbKxc+rgLkL7sApY8" + "vgfeYNUUbMsEhdBr8YC0/ROmJcPmV2yq/hSBH54Pv3EB2VD/B0iwhjuWVoLgGsoDgWXBTtIML6BA" + "2GpRK8xw/V6LsR99uu+OseEYq0wr13ZE0GJ6m0PuC3jEYuvOhlDzi7B6JcNs8VvF6iC4N2/yPqzZ" + "M4n1unHhhCal94etShmlLEH5n000HkhkOMQPpFkFmegbsAAwuJBQMphGK2mpOiDQP+WKN50oAHFF" + "+F/AiVUfmRJZIj6YFlTLBzplEePGdunCaQDQd6Xrf5n4cInuyDeGTvrLc9sizeSsBbngFulmmApb" + "uBHdfrbZpI4MKaDfdPCy3nvG7WSy8nnD25M1WJcMUYQv8VbCC9YmU98xGapuvC1ejEekYoISbft8" + "V5XHTL32pXHKTfwxXBbIdu5ECL47aA6jTQSLLUOXUiC5fPQn0bLilK0VjT9gtAKTu0lh4ArUoQ/i" + "F/Y7vE6SN9cIeCqCGEYtlhxmn4c+3lKt0WKQJ8yM9zS25nTbD678YAOoR3EXPV8k4G/6nc08Z9V9" + "/COUd+w9b69Wm+kmzBuiQvmr2mfQ7HrUrgnmuiKZM4MY/apGH27TWKAYumsriEHmxo7cpP98zkm4" + "LRp19KkpD6NAVrUax48l0AKIaK/vcMFhDjuNswNXOPBHd1r6BW3kwlR25VycDIMoykzqn8x0FjNj" + "IlgGvJ4Qh1nljBNW7MWKzvMsZ0v+uXsy3UULU40h4pnuUiicvoQhx6cujs62SyueAb0psuhA/2WP" + "OgpV35i2ferMOXEp89Y7r8lGmnQ4XwJ7oN+ECF5C86HDhdcyuE94GcRu/hfaapIP2GY/fw/wiD/X" + "kUxywZsD2X73sSVJ9glDm4noTGSYegxpLuO7HK3bQxfDMajXmBBwJ1/9pwDTOKvYhkVhpD33UbMd" + "7aZX0q9l+RDNMhxasC3EG2GKyWmnw2AS1LMBwyb9oNAGg07qaryTWedsIL1O27ATP3tmkPdeCDSz" + "5AvKLHHihjDHGHIzGn6p84rfd+tLbqg82hA2giL7MqWAPdxXuk2OYvidL4Ej+hCLPvd5kjfvicnn" + "KsAcf5vwIpFLgLmfBEicX/KQ4MVUO2gIuT6YENST8nS37VfVsXNQGPWSchU03x8+vwuqXM1LtdEK" + "WsYZaEueD1aiQt1RxXHUZPIVW8/4dAu1JESd5yLAUJ8f+4RaJwhOnxePQgWV5c9mK6jugqTGeVPU" + "8Dicdiekgi7mpdQtvHLS8m20ETqmAjGa3CePOKrYUW68BnaO7X3bY8E247DNhzHbbsjxXyaiRb8O" + "y0NnB+eQahSK5gDbYvKYRwN++x6NPgQukPx7Vu3CdUCyZsUcgi79iVrVphNDLawAdZpDbP5buiGn" + "NYC6CXiK5F4i+6s2JLVHxGUyuU4TwnC1XZpO6bB8zGDWJ7mIHVP/hhLwSuSZxhfrMg==";

// src/lib/dither/matrices.ts
var fromRanks = (size, ranks, steps) => ({
  ranks,
  size,
  steps,
  thresholds: Float32Array.from(ranks, (rank) => (rank + 0.5) / steps)
});
var bayerRanks = (size) => {
  const ranks = new Uint8Array(size * size);
  for (let y = 0;y < size; y++) {
    for (let x = 0;x < size; x++) {
      let rank = 0;
      for (let bit = 1;bit < size; bit *= 2) {
        const xb = Math.floor(x / bit) % 2;
        const yb = Math.floor(y / bit) % 2;
        rank = rank * 4 + 2 * ((xb + yb) % 2) + yb;
      }
      ranks[y * size + x] = rank;
    }
  }
  return ranks;
};
var BAYER_2 = fromRanks(2, bayerRanks(2), 4);
var BAYER_42 = fromRanks(4, bayerRanks(4), 16);
var BAYER_8 = fromRanks(8, bayerRanks(8), 64);
var blueNoise;
var getThresholdMap2 = (matrix) => {
  if (matrix === "bayer4")
    return BAYER_42;
  if (matrix === "bayer2")
    return BAYER_2;
  if (matrix === "bayer8")
    return BAYER_8;
  if (!blueNoise) {
    const bin = atob(BLUE_NOISE_64_BASE64);
    blueNoise = fromRanks(64, Uint8Array.from(bin, (c) => c.codePointAt(0) ?? 0), 256);
  }
  return blueNoise;
};
var wrap = (v, s) => (Math.floor(v) % s + s) % s;
var thresholdAt2 = (matrix, x, y) => {
  const map = getThresholdMap2(matrix);
  return map.thresholds[wrap(y, map.size) * map.size + wrap(x, map.size)] ?? 0;
};
var isInked2 = (matrix, x, y, tone) => tone > thresholdAt2(matrix, x, y);
// src/lib/dither/tokens.ts
var FALLBACKS = {
  blue: "oklch(0.64 0.16 245)",
  green: "oklch(0.68 0.16 152)",
  grey: "oklch(0.6 0 0)",
  ink: "oklch(0.6 0.2 270)",
  orange: "oklch(0.72 0.16 58)",
  pink: "oklch(0.66 0.19 352)",
  purple: "oklch(0.62 0.2 302)",
  red: "oklch(0.62 0.21 26)"
};
var DITHER_COLORS = {
  blue: "--dither-color-blue",
  green: "--dither-color-green",
  grey: "--dither-color-grey",
  ink: "--dither-ink",
  orange: "--dither-color-orange",
  pink: "--dither-color-pink",
  purple: "--dither-color-purple",
  red: "--dither-color-red"
};
var DEFAULT_PALETTE2 = ["--dither-paper", "--dither-ink"];
var cssColor2 = (value) => {
  if (Object.hasOwn(DITHER_COLORS, value)) {
    const k = value;
    return `var(${DITHER_COLORS[k]}, ${FALLBACKS[k]})`;
  }
  return value.startsWith("--") ? `var(${value})` : value;
};
var MOTION2 = { base: 240, ease: "cubic-bezier(0.23, 1, 0.32, 1)", fast: 150, slow: 600 };
// src/lib/dither/style.ts
var SERIES_COLORS2 = [
  "ink",
  "orange",
  "green",
  "pink",
  "purple",
  "blue",
  "red",
  "grey"
];
var seriesColor2 = (color, index) => color ?? SERIES_COLORS2[index % SERIES_COLORS2.length] ?? "ink";
var cellsPath = (width, height, inked) => {
  let path = "";
  for (let y = 0;y < height; y++) {
    let start = -1;
    for (let x = 0;x <= width; x++) {
      const on = x < width && inked(x, y);
      if (on && start === -1)
        start = x;
      else if (!on && start !== -1) {
        path += `M${start} ${y}h${x - start}v1h${start - x}z`;
        start = -1;
      }
    }
  }
  return path;
};
var pathCache = new Map;
var ditherPath = (level, matrix = "bayer4") => {
  const key = `${matrix}:${level}`;
  const cached = pathCache.get(key);
  if (cached !== undefined)
    return cached;
  const { size, thresholds } = getThresholdMap2(matrix);
  const path = cellsPath(size, size, (x, y) => level > (thresholds[y * size + x] ?? 1));
  pathCache.set(key, path);
  return path;
};
var svgUrl = (width, height, path) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges"><path d="${path}"/></svg>`)}")`;
var ditherMask = (level, matrix = "bayer4") => {
  const { size } = getThresholdMap2(matrix);
  return svgUrl(size, size, ditherPath(level, matrix));
};
var times = (cell, count) => typeof cell === "number" ? `${cell * count}px` : `calc(${cell} * ${count})`;
var ditherMaskStyle2 = (level, { matrix = "bayer4", cell = "var(--dither-cell)" } = {}) => {
  const { size } = getThresholdMap2(matrix);
  const image = ditherMask(level, matrix);
  const tile = times(cell, size);
  return { WebkitMaskImage: image, WebkitMaskRepeat: "repeat", WebkitMaskSize: tile, maskImage: image, maskRepeat: "repeat", maskSize: tile };
};
var DOTTED = { path: cellsPath(4, 4, (x, y) => y % 2 === 0 && (x + y / 2) % 2 === 0), size: 4 };
var HATCHED = { path: cellsPath(4, 4, (x, y) => (x + y) % 4 === 3), size: 4 };
var fillTile = (variant) => variant === "dotted" ? DOTTED : HATCHED;
var rampCache = new Map;
var ditherRamp = ({ edge, length, extent = length, from, to, matrix = "bayer4" }) => {
  const key = `${edge}:${length}:${extent}:${from}:${to}:${matrix}`;
  const cached = rampCache.get(key);
  if (cached)
    return cached;
  const { size, thresholds } = getThresholdMap2(matrix);
  const fade = Math.max(1, Math.round(length));
  const along = Math.ceil(Math.max(fade, extent) / size) * size;
  const vertical = edge === "top" || edge === "bottom";
  const width = vertical ? size : along;
  const height = vertical ? along : size;
  const levelAt = (i) => {
    const step = edge === "top" || edge === "left" ? i : along - 1 - i;
    return step >= fade ? to : from + (to - from) * ((step + 0.5) / fade);
  };
  const tile = {
    width,
    height,
    path: cellsPath(width, height, (x, y) => levelAt(vertical ? y : x) > (thresholds[y % size * size + x % size] ?? 1))
  };
  rampCache.set(key, tile);
  return tile;
};
var EDGE_POS = { bottom: "left bottom", left: "left top", right: "right top", top: "left top" };
var fillStyle2 = (variant, { color = "ink", cell = "var(--dither-cell)", edge = "bottom", length = 24, from = 1, to = 0.0625, matrix = "bayer4" } = {}) => {
  const backgroundColor = cssColor2(color);
  if (variant === "solid")
    return { backgroundColor };
  if (variant === "dotted" || variant === "hatched") {
    const { size, path } = fillTile(variant);
    const image = svgUrl(size, size, path);
    const tile = times(cell, size);
    return { WebkitMaskImage: image, WebkitMaskSize: tile, backgroundColor, maskImage: image, maskSize: tile };
  }
  const ramp = ditherRamp({ edge, from, length, matrix, to });
  const { size } = getThresholdMap2(matrix);
  const image = `${svgUrl(ramp.width, ramp.height, ramp.path)}, ${ditherMask(to, matrix)}`;
  const maskSize = `${times(cell, ramp.width)} ${times(cell, ramp.height)}, ${times(cell, size)}`;
  const maskRepeat = `${edge === "top" || edge === "bottom" ? "repeat-x" : "repeat-y"}, repeat`;
  const maskPosition = `${EDGE_POS[edge]}, ${EDGE_POS[edge]}`;
  return {
    WebkitMaskImage: image,
    WebkitMaskPosition: maskPosition,
    WebkitMaskRepeat: maskRepeat,
    WebkitMaskSize: maskSize,
    backgroundColor,
    maskImage: image,
    maskPosition,
    maskRepeat,
    maskSize
  };
};
var BLOOM_LEVELS = { high: { blur: 18, strength: 0.55 }, low: { blur: 10, strength: 0.3 } };
var bloomLayerStyle = (bloom) => {
  if (bloom === "off")
    return;
  const { blur, strength } = BLOOM_LEVELS[bloom];
  return { filter: `blur(${blur}px)`, opacity: `calc(var(--dither-bloom, 1) * ${strength})` };
};
// src/lib/dither/color.ts
"use client";
var probe = null;
var getProbe = () => {
  if (!probe) {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    probe = c.getContext("2d", { willReadFrequently: true });
  }
  return probe;
};
var resolveColor = (value, el) => {
  const span = document.createElement("span");
  span.style.color = cssColor2(value);
  span.style.display = "none";
  (el ?? document.documentElement).append(span);
  const { color } = getComputedStyle(span);
  span.remove();
  const ctx = getProbe();
  if (!ctx)
    return [0, 0, 0, 1];
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
};
var readDitherCell2 = (el) => {
  const value = Number.parseFloat(getComputedStyle(el ?? document.documentElement).getPropertyValue("--dither-cell"));
  return Number.isFinite(value) && value > 0 ? value : 3;
};
var listeners = new Set;
var observer = null;
var subscribeToTheme = (listener) => {
  listeners.add(listener);
  if (!observer) {
    observer = new MutationObserver(() => {
      for (const fn of listeners)
        fn();
    });
    observer.observe(document.documentElement, { attributeFilter: ["class", "style", "data-theme"], attributes: true });
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
};
// src/lib/dither/motion.ts
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
"use client";
var REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
var subscribeReduced = (cb) => {
  const q = window.matchMedia(REDUCED_QUERY);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
var usePrefersReducedMotion2 = () => useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false);
var subscribeVis = (cb) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};
var useInView = (ref, rootMargin = "120px") => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el)
      return;
    const obs = new IntersectionObserver(([e]) => setInView(e?.isIntersecting ?? false), { rootMargin });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, rootMargin]);
  return inView;
};
var NO_TARGET = { current: null };
var useFrameLoop2 = (callback, { target, enabled = true, fps = 30, stillTime = 0 } = {}) => {
  const cbRef = useRef(callback);
  cbRef.current = callback;
  const reduced = usePrefersReducedMotion2();
  const visible = useSyncExternalStore(subscribeVis, () => document.visibilityState === "visible", () => true);
  const inView = useInView(target ?? NO_TARGET);
  const isStatic = reduced || !enabled;
  const isRunning = !isStatic && visible && (target ? inView : true);
  const timeRef = useRef(0);
  useEffect(() => {
    if (isStatic) {
      cbRef.current(stillTime, 0);
      return;
    }
    if (!isRunning)
      return;
    const interval = 1000 / Math.max(1, fps);
    let frame = 0;
    let lastTick = performance.now();
    let lastDraw = -Infinity;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const delta = Math.min((now - lastTick) / 1000, 0.1);
      lastTick = now;
      timeRef.current += delta;
      if (now - lastDraw >= interval - 2) {
        const since = Math.min((now - lastDraw) / 1000, 0.1);
        lastDraw = now;
        cbRef.current(timeRef.current, since);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isStatic, isRunning, fps, stillTime]);
  return isStatic ? "static" : isRunning ? "running" : "paused";
};
// src/lib/dither/shader.tsx
import { useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";
import { jsxDEV } from "react/jsx-dev-runtime";
"use client";
var GLSL_HELPERS = `
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 dither_permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)), x0 = v - i + dot(i, C.xx), i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1; i = mod(i, 289.0);
  vec3 p = dither_permute(dither_permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0); m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0, h = abs(x) - 0.5, a0 = x - floor(x + 0.5);
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.5; mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { sum += amp * snoise(p); p = rot * p * 2.02 + vec2(11.3, 4.7); amp *= 0.5; }
  return clamp(0.5 + 0.5 * sum / 0.9375, 0.0, 1.0);
}
vec4 dither_paletteEntry(float idx) { return texture2D(u_palette, vec2((idx + 0.5) / u_paletteSize, 0.5)); }
`;
var VERT = `attribute vec2 a_position; void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;
var GLSL_TYPES = { 1: "float", 2: "vec2", 3: "vec3", 4: "vec4" };
var IDENT = /^[A-Za-z][A-Za-z0-9_]*$/;
var buildFragment = (field, specs) => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_resolution; uniform float u_time; uniform float u_levels;
uniform sampler2D u_thresholds; uniform float u_matrixSize; uniform float u_rankStep;
uniform sampler2D u_palette; uniform float u_paletteSize;
${specs.map((s) => `uniform ${GLSL_TYPES[s.size]} ${s.name};`).join(`
`)}
${GLSL_HELPERS}
${field}
void main() {
  vec2 cell = floor(gl_FragCoord.xy), uv = (cell + 0.5) / u_resolution;
  float steps = u_levels - 1.0;
  float tone = floor(clamp(field(uv, u_resolution, u_time), 0.0, 1.0) * steps + 0.5) / steps;
  vec2 at = (mod(cell, u_matrixSize) + 0.5) / u_matrixSize;
  float threshold = (floor(texture2D(u_thresholds, at).r * 255.0 + 0.5) + 0.5 * u_rankStep) / 256.0;
  float scaled = tone * (u_paletteSize - 1.0), idx = floor(scaled);
  vec4 color = dither_paletteEntry(min(idx + step(threshold, scaled - idx), u_paletteSize - 1.0));
  gl_FragColor = vec4(color.rgb * color.a, color.a);
}`;
var createTex = (gl) => {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
};
var compile = (gl, type, src) => {
  const s = gl.createShader(type);
  if (!s)
    return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (gl.getShaderParameter(s, gl.COMPILE_STATUS))
    return s;
  gl.deleteShader(s);
  return null;
};
var createRenderer = (gl, field, specs) => {
  const v = compile(gl, gl.VERTEX_SHADER, VERT);
  const f = compile(gl, gl.FRAGMENT_SHADER, buildFragment(field, specs));
  const prog = gl.createProgram();
  if (!v || !f || !prog)
    return null;
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(prog, "a_position");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const loc = (n) => gl.getUniformLocation(prog, n);
  const uRes = loc("u_resolution"), uTime = loc("u_time"), uLevels = loc("u_levels");
  const uMatSize = loc("u_matrixSize"), uRankStep = loc("u_rankStep"), uPalSize = loc("u_paletteSize");
  gl.uniform1i(loc("u_thresholds"), 0);
  gl.uniform1i(loc("u_palette"), 1);
  const custom = specs.map((s) => ({ ...s, loc: loc(s.name) }));
  const thresholds = createTex(gl), palette = createTex(gl);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  return {
    dispose: () => {
      gl.deleteTexture(thresholds);
      gl.deleteTexture(palette);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
    draw: (cols, rows, time, levels, uniforms) => {
      gl.viewport(0, 0, cols, rows);
      gl.uniform2f(uRes, cols, rows);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uLevels, levels);
      for (const s of custom) {
        const val = uniforms[s.name];
        if (val === undefined)
          continue;
        if (typeof val === "number")
          gl.uniform1f(s.loc, val);
        else if (val.length === 2)
          gl.uniform2f(s.loc, val[0], val[1]);
        else if (val.length === 3)
          gl.uniform3f(s.loc, val[0], val[1], val[2]);
        else
          gl.uniform4f(s.loc, val[0], val[1], val[2], val[3]);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    setMatrix: (map) => {
      const step = 256 / map.steps;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, thresholds);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, map.size, map.size, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, Uint8Array.from(map.ranks, (r) => r * step));
      gl.uniform1f(uMatSize, map.size);
      gl.uniform1f(uRankStep, step);
    },
    setPalette: (colors) => {
      const bytes = new Uint8Array(colors.length * 4);
      colors.forEach((c, i) => bytes.set(c.map((ch) => Math.round(ch * 255)), i * 4));
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, palette);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, colors.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
      gl.uniform1f(uPalSize, colors.length);
    }
  };
};
var NO_UNIFORMS = {};
var CANVAS_CLASS = "absolute top-0 left-0 block opacity-100 transition-opacity duration-700 ease-out [image-rendering:pixelated] group-data-[state=fallback]/dither:opacity-0 group-data-[state=fallback]/dither:duration-0 motion-reduce:transition-none";
var DitherShader2 = ({
  field,
  uniforms = NO_UNIFORMS,
  matrix = "bayer4",
  levels,
  cell,
  palette = DEFAULT_PALETTE2,
  speed = 1,
  animate = true,
  fps = 30,
  stillTime = 0,
  fallback,
  className,
  "aria-hidden": ariaHidden = true,
  ref,
  ...props
}) => {
  const rootRef = useRef2(null);
  const rendererRef = useRef2(null);
  const sizeRef = useRef2({ cols: 0, rows: 0 });
  const timeRef = useRef2(stillTime);
  const hasFrameRef = useRef2(false);
  const hasRunRef = useRef2(false);
  const [hasFrame, setHasFrame] = useState2(false);
  const near = useInView(rootRef, "200px");
  const map = getThresholdMap2(matrix);
  const resolvedLevels = Math.min(256, Math.max(2, Math.round(levels ?? map.steps + 1)));
  const paletteKey = palette.join("|");
  const specs = Object.keys(uniforms).sort().flatMap((name) => {
    const v = uniforms[name];
    return v !== undefined && IDENT.test(name) && !name.startsWith("u_") ? [{ name, size: typeof v === "number" ? 1 : v.length }] : [];
  });
  const specKey = specs.map((s) => `${s.name}:${s.size}`).join(",");
  const markFrame = (drawn) => {
    if (hasFrameRef.current !== drawn) {
      hasFrameRef.current = drawn;
      setHasFrame(drawn);
    }
  };
  const live = useRef2({ levels: resolvedLevels, map, paletteKey, speed, uniforms });
  live.current = { levels: resolvedLevels, map, paletteKey, speed, uniforms };
  const draw = () => {
    const r = rendererRef.current;
    const { cols, rows } = sizeRef.current;
    if (!r || !cols || !rows)
      return;
    r.draw(cols, rows, timeRef.current, live.current.levels, live.current.uniforms);
    markFrame(true);
  };
  const reduced = usePrefersReducedMotion2();
  useEffect2(() => {
    hasRunRef.current = false;
  }, [stillTime]);
  const loopState = useFrameLoop2((time, delta) => {
    if (delta > 0) {
      timeRef.current += delta * live.current.speed;
      hasRunRef.current = true;
    } else if (reduced || !hasRunRef.current)
      timeRef.current = time;
    draw();
  }, { enabled: animate, fps, stillTime, target: rootRef });
  useEffect2(() => {
    const root = rootRef.current;
    if (!root || !near)
      return;
    const canvas = document.createElement("canvas");
    canvas.className = CANVAS_CLASS;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power", premultipliedAlpha: true, stencil: false });
    if (!gl)
      return;
    root.append(canvas);
    const resolvePal = () => live.current.paletteKey.split("|").map((c) => resolveColor(c, root));
    const build = () => {
      rendererRef.current?.dispose();
      const r = createRenderer(gl, field, specs);
      rendererRef.current = r;
      r?.setMatrix(live.current.map);
      r?.setPalette(resolvePal());
    };
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const snapped = Math.max(1, Math.round((cell ?? readDitherCell2(root)) * dpr)) / dpr;
      const st = getComputedStyle(root);
      const cols = Math.max(1, Math.ceil((Number.parseFloat(st.width) || root.offsetWidth) / snapped));
      const rows = Math.max(1, Math.ceil((Number.parseFloat(st.height) || root.offsetHeight) / snapped));
      sizeRef.current = { cols, rows };
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * snapped}px`;
      canvas.style.height = `${rows * snapped}px`;
      draw();
    };
    const onTheme = () => {
      rendererRef.current?.setPalette(resolvePal());
      draw();
    };
    const onLost = (e) => {
      e.preventDefault();
      rendererRef.current = null;
      markFrame(false);
    };
    const onRestored = () => {
      build();
      draw();
    };
    build();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);
    const unsub = subscribeToTheme(onTheme);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      ro.disconnect();
      unsub();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      rendererRef.current?.dispose();
      rendererRef.current = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      markFrame(false);
    };
  }, [field, specKey, cell, near]);
  useEffect2(() => {
    rendererRef.current?.setMatrix(map);
  }, [map]);
  useEffect2(() => {
    if (rootRef.current)
      rendererRef.current?.setPalette(paletteKey.split("|").map((c) => resolveColor(c, rootRef.current)));
  }, [paletteKey]);
  useEffect2(() => {
    if (loopState !== "running")
      draw();
  });
  return /* @__PURE__ */ jsxDEV("div", {
    ref: (node) => {
      rootRef.current = node;
      if (typeof ref === "function")
        ref(node);
      else if (ref)
        ref.current = node;
    },
    "aria-hidden": ariaHidden,
    "data-state": hasFrame ? loopState : "fallback",
    className: cn2("group/dither pointer-events-none relative overflow-hidden", className),
    ...props,
    children: /* @__PURE__ */ jsxDEV("div", {
      "data-dither-fallback": true,
      className: "absolute inset-0 opacity-0 transition-opacity delay-700 duration-0 group-data-[state=fallback]/dither:opacity-100 group-data-[state=fallback]/dither:delay-0",
      children: fallback ?? /* @__PURE__ */ jsxDEV("div", {
        className: "absolute inset-0",
        style: { backgroundColor: cssColor2(palette[0]) }
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
};
// src/lib/dither/fill.tsx
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
var FillPattern2 = ({
  id,
  fill,
  color = "ink",
  cell = 3,
  level = 1,
  floor = 0.0625,
  matrix = "bayer4",
  ramp
}) => {
  const ink = { fill: cssColor2(color) };
  if (fill === "solid") {
    return /* @__PURE__ */ jsxDEV2("pattern", {
      id,
      width: cell,
      height: cell,
      patternUnits: "userSpaceOnUse",
      children: /* @__PURE__ */ jsxDEV2("rect", {
        width: cell,
        height: cell,
        style: ink
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  if (fill === "dotted" || fill === "hatched") {
    const { size, path } = fillTile(fill);
    return /* @__PURE__ */ jsxDEV2("pattern", {
      id,
      width: size * cell,
      height: size * cell,
      patternUnits: "userSpaceOnUse",
      shapeRendering: "crispEdges",
      children: /* @__PURE__ */ jsxDEV2("path", {
        d: path,
        transform: `scale(${cell})`,
        style: ink
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  if (!ramp) {
    const tile = getThresholdMap2(matrix).size * cell;
    return /* @__PURE__ */ jsxDEV2("pattern", {
      id,
      width: tile,
      height: tile,
      patternUnits: "userSpaceOnUse",
      shapeRendering: "crispEdges",
      children: /* @__PURE__ */ jsxDEV2("path", {
        d: ditherPath(level, matrix),
        transform: `scale(${cell})`,
        style: ink
      }, undefined, false, undefined, this)
    }, undefined, false, undefined, this);
  }
  const tile = ditherRamp({ edge: ramp.edge, extent: (ramp.extent ?? ramp.length) / cell, from: level, length: ramp.length / cell, matrix, to: floor });
  const width = tile.width * cell;
  const height = tile.height * cell;
  const origin = {
    bottom: { x: 0, y: ramp.at - height },
    left: { x: ramp.at, y: 0 },
    right: { x: ramp.at - width, y: 0 },
    top: { x: 0, y: ramp.at }
  }[ramp.edge];
  return /* @__PURE__ */ jsxDEV2("pattern", {
    id,
    x: origin.x,
    y: origin.y,
    width,
    height,
    patternUnits: "userSpaceOnUse",
    shapeRendering: "crispEdges",
    children: /* @__PURE__ */ jsxDEV2("path", {
      d: tile.path,
      transform: `scale(${cell})`,
      style: ink
    }, undefined, false, undefined, this)
  }, undefined, false, undefined, this);
};
var BloomGroup2 = ({ bloom, style, ...props }) => {
  const layer = bloomLayerStyle(bloom);
  return layer ? /* @__PURE__ */ jsxDEV2("g", {
    "aria-hidden": "true",
    ...props,
    style: { ...layer, ...style }
  }, undefined, false, undefined, this) : null;
};
// src/lib/dither/diffuse.ts
var BW = [[0, 0, 0], [1, 1, 1]];
var KERNELS = {
  atkinson: [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]],
  "floyd-steinberg": [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]],
  "sierra-lite": [[1, 0, 2 / 4], [-1, 1, 1 / 4], [0, 1, 1 / 4]]
};
var nearest = (palette, r, g, b) => {
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0;i < palette.length; i++) {
    const c = palette[i];
    if (!c)
      continue;
    const dr = r - c[0], dg = g - c[1], db = b - c[2];
    const d = 0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  }
  return palette[best] ?? palette[0];
};
var write = (out, o, c, a) => {
  out[o] = c[0] * 255;
  out[o + 1] = c[1] * 255;
  out[o + 2] = c[2] * 255;
  out[o + 3] = a;
};
var ditherImage2 = (image, options = { method: "floyd-steinberg" }) => {
  const { data, width, height } = image;
  const palette = options.palette ?? BW;
  const bias = 0.5 - (options.threshold ?? 0.5);
  const out = new Uint8ClampedArray(data.length);
  if (options.method === "bayer4" || options.method === "bayer8" || options.method === "blue-noise") {
    const map = getThresholdMap2(options.method);
    const spread = 1 / (palette.length - 1);
    for (let y = 0;y < height; y++) {
      for (let x = 0;x < width; x++) {
        const o = (y * width + x) * 4;
        const t = map.thresholds[y % map.size * map.size + x % map.size] ?? 0.5;
        const shift = (0.5 - t) * spread + bias;
        const c = nearest(palette, (data[o] ?? 0) / 255 + shift, (data[o + 1] ?? 0) / 255 + shift, (data[o + 2] ?? 0) / 255 + shift);
        write(out, o, c, data[o + 3] ?? 255);
      }
    }
    return new ImageData(out, width, height);
  }
  const kernel = KERNELS[options.method];
  const serpentine = options.serpentine ?? true;
  const work = new Float32Array(width * height * 3);
  for (let i = 0;i < width * height; i++) {
    work[i * 3] = (data[i * 4] ?? 0) / 255 + bias;
    work[i * 3 + 1] = (data[i * 4 + 1] ?? 0) / 255 + bias;
    work[i * 3 + 2] = (data[i * 4 + 2] ?? 0) / 255 + bias;
  }
  for (let y = 0;y < height; y++) {
    const rev = serpentine && y % 2 === 1;
    for (let step = 0;step < width; step++) {
      const x = rev ? width - 1 - step : step;
      const i = y * width + x;
      const r = work[i * 3] ?? 0, g = work[i * 3 + 1] ?? 0, b = work[i * 3 + 2] ?? 0;
      const c = nearest(palette, r, g, b);
      write(out, i * 4, c, data[i * 4 + 3] ?? 255);
      const er = r - c[0], eg = g - c[1], eb = b - c[2];
      for (const [dx, dy, w] of kernel) {
        const nx = rev ? x - dx : x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= width || ny >= height)
          continue;
        const t = (ny * width + nx) * 3;
        work[t] = (work[t] ?? 0) + er * w;
        work[t + 1] = (work[t + 1] ?? 0) + eg * w;
        work[t + 2] = (work[t + 2] ?? 0) + eb * w;
      }
    }
  }
  return new ImageData(out, width, height);
};
// src/components/tide-field.tsx
import { useEffect as useEffect3, useRef as useRef3, useState as useState3 } from "react";
import { jsxDEV as jsxDEV3, Fragment } from "react/jsx-dev-runtime";
"use client";
var TIDE_FIELD = `
float field(vec2 uv, vec2 res, float t) {
  float x = uv.x * res.x / res.y;
  float swell = sin(x * 3.1 + t * 0.55) * 0.025 + snoise(vec2(x * 1.4, t * 0.08)) * 0.035;
  float depth = uv.y - (tideLevel + swell);
  return 1.0 - smoothstep(0.0, tideShore, depth);
}
`;
function useScopedTheme() {
  const ref = useRef3(null);
  const [theme, setTheme] = useState3("");
  useEffect3(() => {
    const host = ref.current?.closest("[data-theme]") ?? document.documentElement;
    const read = () => setTheme(host.getAttribute("data-theme") ?? "");
    read();
    const observer = new MutationObserver(read);
    observer.observe(host, { attributeFilter: ["data-theme"], attributes: true });
    return () => observer.disconnect();
  }, []);
  return [ref, theme];
}
function TideField2({
  level = 0.3,
  shore = 0.35,
  ink = "--dither-ink",
  paper = "--dither-paper",
  cell = 4,
  speed = 1,
  ...props
}) {
  const [probe, theme] = useScopedTheme();
  return /* @__PURE__ */ jsxDEV3(Fragment, {
    children: [
      /* @__PURE__ */ jsxDEV3("span", {
        ref: probe,
        hidden: true
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV3(DitherShader2, {
        ...props,
        cell,
        speed,
        matrix: "bayer4",
        field: TIDE_FIELD,
        palette: [paper, ink],
        uniforms: {
          tideLevel: Math.min(1, Math.max(0, level)),
          tideShore: Math.max(0.02, shore)
        }
      }, theme, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
export { BAYER_42, getThresholdMap2, thresholdAt2, isInked2, DEFAULT_PALETTE2, cssColor2, MOTION2, SERIES_COLORS2, seriesColor2, ditherMaskStyle2, fillStyle2, readDitherCell2, usePrefersReducedMotion2, useFrameLoop2, DitherShader2, FillPattern2, BloomGroup2, ditherImage2, TideField2 };
