import "./modulepreload-polyfill.js";
import { a as e, o as t, t as n } from "./site.js";
e(),
  t(
    (e) =>
      (document.title = e === `ja` ? `${n.ja}｜${n.en}` : `${n.en} | ${n.ja}`),
  );
var r = [`#ff9fb6`, `#ffd56b`, `#8fdcc0`, `#b6a4f3`, `#ffb787`, `#8cc6ff`],
  i = `http://www.w3.org/2000/svg`;
function a() {
  let e = document.querySelector(`.bunting`);
  if (!e) return;
  let t = e.clientWidth;
  if (!t) return;
  let n = t < 760;
  e.setAttribute(`viewBox`, `0 0 ${t} 96`), e.replaceChildren();
  let a = n ? 20 : 24,
    o = n ? 30 : 38,
    s = n ? 19 : 24,
    c = n ? 22 : 27,
    l = 0;
  for (let [n, u] of [
    [-10, t / 2],
    [t / 2, t + 10],
  ]) {
    let t = (n + u) / 2,
      d = 4 + a * 2,
      f = document.createElementNS(i, `path`);
    f.setAttribute(`d`, `M${n} 4 Q${t} ${d} ${u} 4`),
      f.setAttribute(`fill`, `none`),
      f.setAttribute(`stroke`, `#ffffff`),
      f.setAttribute(`stroke-width`, `2.5`),
      e.append(f);
    let p = Math.max(3, Math.floor((u - n) / o));
    for (let a = 1; a < p; a++) {
      let o = a / p,
        f = (1 - o) * (1 - o) * n + 2 * (1 - o) * o * t + o * o * u,
        m = (1 - o) * (1 - o) * 4 + 2 * (1 - o) * o * d + o * o * 4,
        h = 2 * (1 - o) * (t - n) + 2 * o * (u - t),
        g = 2 * (1 - o) * (d - 4) + 2 * o * (4 - d),
        _ = Math.atan2(g, h),
        v = Math.cos(_),
        y = Math.sin(_),
        b = -y,
        x = v,
        S = document.createElementNS(i, `path`),
        C = s / 2;
      S.setAttribute(
        `d`,
        `M${f - v * C} ${m - y * C} L${f + v * C} ${m + y * C} L${f + b * c} ${m + x * c} Z`,
      ),
        S.setAttribute(`fill`, r[l++ % r.length]),
        S.setAttribute(`stroke`, `#ffffff`),
        S.setAttribute(`stroke-width`, `2.5`),
        S.setAttribute(`stroke-linejoin`, `round`),
        e.append(S);
    }
  }
}
a(), new ResizeObserver(a).observe(document.querySelector(`.hero`));
