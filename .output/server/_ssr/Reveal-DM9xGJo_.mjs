import { n as __toESM } from "../_runtime.mjs";
import { u as cn } from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Reveal-DM9xGJo_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useInView(threshold = 0.18) {
  const ref = (0, import_react.useRef)(null);
  const [visible, setVisible] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: "0px 0px -8% 0px",
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return {
    ref,
    visible,
  };
}
function Reveal({ children, className, delay = 0, as: Tag = "div" }) {
  const { ref, visible } = useInView();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
    ref,
    "data-visible": visible,
    style: { transitionDelay: `${delay}ms` },
    className: cn("reveal", className),
    children,
  });
}
//#endregion
export { useInView as n, Reveal as t };
