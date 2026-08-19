import { d as e, f as t, m as n, u as r } from "./society-DQJz6JpX.js";
var i = n(t(), 1),
  a = e();
function o(e = 0.18) {
  let t = (0, i.useRef)(null),
    [n, r] = (0, i.useState)(!1);
  return (
    (0, i.useEffect)(() => {
      let n = t.current;
      if (!n) return;
      if (typeof IntersectionObserver > `u`) {
        r(!0);
        return;
      }
      let i = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            e.isIntersecting && (r(!0), i.unobserve(e.target));
          });
        },
        { threshold: e, rootMargin: `0px 0px -8% 0px` },
      );
      return (i.observe(n), () => i.disconnect());
    }, [e]),
    { ref: t, visible: n }
  );
}
function s({ children: e, className: t, delay: n = 0, as: i = `div` }) {
  let { ref: s, visible: c } = o();
  return (0, a.jsx)(i, {
    ref: s,
    "data-visible": c,
    style: { transitionDelay: `${n}ms` },
    className: r(`reveal`, t),
    children: e,
  });
}
export { o as n, s as t };
