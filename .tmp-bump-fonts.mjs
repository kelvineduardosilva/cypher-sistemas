import { readFileSync, writeFileSync } from "node:fs";

function format(n) {
  const rounded = Math.round((n + Number.EPSILON) * 100) / 100;
  return String(rounded);
}

function bumpPx(value) {
  return value.replace(/([\d.]+)px/g, (_, n) => `${format(parseFloat(n) + 2)}px`);
}

function bumpClampMiddles(value) {
  return value.replace(/clamp\(\s*([^,]+),\s*([^,]+),\s*([^)]+)\)/g, (match, min, mid, max) => {
    const preferred = mid.trim();
    if (/^[\d.]+vw$/.test(preferred)) {
      return `clamp(${min}, calc(${preferred} + 2px), ${max})`;
    }
    return match;
  });
}

function bumpValue(value) {
  const outer = value.match(/^calc\((clamp\([^)]+\))\s*\+\s*([\d.]+)px\)$/);
  if (outer) {
    return `calc(${outer[1]} + ${format(parseFloat(outer[2]) + 2)}px)`;
  }
  return bumpClampMiddles(bumpPx(value));
}

function bumpCss(css) {
  return css.replace(/font-size:\s*([^;]+);/g, (_, value) => `font-size: ${bumpValue(value.trim())};`);
}

for (const file of process.argv.slice(2)) {
  const before = readFileSync(file, "utf8");
  const after = bumpCss(before);
  writeFileSync(file, after);
  const count = (after.match(/font-size:/g) || []).length;
  console.log(`${file}: ${count} font-size declarations`);
}
