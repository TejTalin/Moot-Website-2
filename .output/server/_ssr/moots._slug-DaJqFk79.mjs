import { r as MOOTS } from "./society-q9MyZKb_.mjs";
import {
  M as notFound,
  m as createFileRoute,
  p as lazyRouteComponent,
} from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots._slug-DaJqFk79.js
var $$splitComponentImporter = () => import("./moots._slug-CtiYC25m.mjs");
var Route = createFileRoute("/moots/$slug")({
  loader: ({ params }) => {
    const moot = MOOTS.find((m) => m.slug === params.slug);
    if (!moot) throw notFound();
    return { moot };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [
          { title: "Edition unavailable — Lex Excelsior" },
          {
            name: "robots",
            content: "noindex",
          },
        ],
      };
    const { moot } = loaderData;
    const description = `${moot.edition}, ${moot.dates} — ${moot.proposition}. Rulebook, eligibility and registration details.`;
    return {
      meta: [
        { title: `${moot.name} — ${moot.edition} | Lex Excelsior` },
        {
          name: "description",
          content: description,
        },
        {
          property: "og:title",
          content: `${moot.name} — ${moot.edition}`,
        },
        {
          property: "og:description",
          content: description,
        },
      ],
    };
  },
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
//#endregion
export { Route as t };
