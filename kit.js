// Works with the files of this set: recolour them, draw them on a canvas, or turn them into SVG. No dependencies.
const rgb = c => [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) / .255) / 1000);
export const parts = file => file.layers[0].shapes;
const colour = g => '#' + g.it[1].c.k.slice(0, 3).map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');

/** A copy in other colours. colours = { skin: '#c98d63', muscle: null }; null leaves that part out. */
export function recolour(file, colours) {
  const copy = JSON.parse(JSON.stringify(file)); copy.layers[0].shapes = parts(copy).filter(g => colours[g.nm] !== null);
  for (const g of parts(copy)) if (colours[g.nm]) g.it[1].c.k = [...rgb(colours[g.nm]), 1];
  return copy;
}

function value(prop, t) {
  if (!prop.a) return [].concat(prop.k);
  const k = prop.k; let i = 0; while (i < k.length - 2 && t >= k[i + 1].t) i++;
  const a = k[i], b = k[i + 1], p = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))); return a.s.map((v, j) => v + (b.s[j] - v) * p);
}

const n = v => +v.toFixed(1);
function path(shape) {
  const { v, i, o } = shape.ks.k; let d = `M${n(v[0][0])} ${n(v[0][1])}`;
  v.forEach((a, k) => { const m = (k + 1) % v.length, b = v[m], line = !o[k][0] && !o[k][1] && !i[m][0] && !i[m][1]; if (!line) d += `C${[a[0] + o[k][0], a[1] + o[k][1], b[0] + i[m][0], b[1] + i[m][1], ...b].map(n).join(' ')}`; else if (m) d += `L${n(b[0])} ${n(b[1])}`; });
  return d + 'Z';
}

/** SVG text. Without a frame number it is animated and loops; with one it is a still picture. Every part has its colour name as class. */
export function toSvg(file, frame) {
  const animated = frame === undefined, dur = +((file.op - file.ip) / file.fr).toFixed(2), t = frame ?? 0;
  const wrap = (prop, type, inner, skip) => {
    const now = value(prop, t).map(v => type === 'scale' ? v / 100 : v).map(v => +v.toFixed(3)); if (!prop.a && skip(now)) return inner;
    const move = animated && prop.a ? `<animateTransform attributeName="transform" type="${type}" dur="${dur}s" repeatCount="indefinite" keyTimes="${prop.k.map(k => +(k.t / file.op).toFixed(4)).join(';')}" values="${prop.k.map(k => k.s.map(v => type === 'scale' ? +(v / 100).toFixed(3) : v).join(' ')).join(';')}"/>` : '';
    return `<g transform="${type}(${now.join(' ')})">${move}${inner}</g>`;
  };
  const body = [...parts(file)].reverse().map(g => { const [shape, , tr] = g.it; return wrap(tr.p, 'translate', wrap(tr.r, 'rotate', wrap(tr.s, 'scale', `<path class="${g.nm}" fill="${colour(g)}" d="${path(shape)}"/>`, v => v[0] === 1 && v[1] === 1), v => !v[0]), () => false); });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${file.w} ${file.h}" role="img"><title>${file.nm.replace(/[&<]/g, c => c === '&' ? '&amp;' : '&lt;')}</title>${body.join('')}</svg>`;
}

const cache = new WeakMap();
/** Draw one frame on a 2D canvas context, size x size pixels. */
export function draw(ctx, file, frame, size) {
  if (!cache.has(file)) cache.set(file, [...parts(file)].reverse().map(g => [new Path2D(path(g.it[0])), colour(g), g.it[2]]));
  ctx.save(); ctx.scale(size / file.w, size / file.h);
  for (const [p, fill, tr] of cache.get(file)) { const [x, y] = value(tr.p, frame), [r] = value(tr.r, frame), [sx, sy] = value(tr.s, frame); ctx.save(); ctx.translate(x, y); ctx.rotate(r * Math.PI / 180); ctx.scale(sx / 100, sy / 100); ctx.fillStyle = fill; ctx.fill(p); ctx.restore(); }
  ctx.restore();
}
