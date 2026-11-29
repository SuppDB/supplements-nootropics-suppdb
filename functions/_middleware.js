// 1. Old Cloudflare Pages host -> canonical domain. Exact-host match so branch-preview
//    hosts and the custom domain are never redirected.
// 2. Repo-only files -> the site's normal 404 (below).
// 3. Alternate spellings of a live ingredient monograph -> that monograph (since
//    2026-11-28). The sample carried one ingredient under two label spellings, so it had
//    two pages; scripts/generate_seo_pages.py (INGREDIENT_ALIASES) now folds the alias
//    into the canonical page and no longer writes the alias page. Each alias slug 301s,
//    in every locale (and from /x.html or /x/), to the canonical slug in the same locale.
//    Unconditional: an alias page left on disk is never served.
// Everything else falls through to the static assets (404.html, _headers, _redirects unchanged).
const OLD_HOST = "supplements-nootropics-suppdb.pages.dev";
const NEW_HOST = "suppdb.dataengineered.io";
const INGREDIENT = /^(\/(?:es|de|fr|pt-br))?\/ingredients\/([a-z0-9-]+)(?:\.html|\/)?$/;

// Alias -> canonical slug. Only slugs with no page of their own; the target must exist.
// Keep in step with INGREDIENT_ALIASES in scripts/generate_seo_pages.py.
const ALIASES = {
  "vitamin-b5-pantothenic-acid": "pantothenic-acid-vitamin-b5",
};

// Repo-only files. Pages serves the whole repository root, so without this the
// translation catalogs, the build scripts, their config, the README and dotfiles
// would be downloadable from the site. They get the site's normal 404 instead
// (they stay in the GitHub repository), as do the Kaggle upload files, examples,
// notebooks, tests, the changelog, the GitHub community files and the i18n tool's
// marker file in each language folder. Anything a page, llms.txt or a listing
// links stays served.
const REPO_ONLY_PREFIXES = ["/locales/", "/scripts/", "/kaggle/", "/examples/", "/notebooks/", "/tests/"];
const REPO_ONLY_FILES = new Set([
  "/i18n.config.json", "/readme.md", "/vercel.json", "/requirements.txt",
  "/changelog.md", "/contributing.md", "/code_of_conduct.md", "/security.md", "/assets/readme.md",
  "/es/_i18n-generated.txt", "/de/_i18n-generated.txt", "/fr/_i18n-generated.txt", "/pt-br/_i18n-generated.txt",
]);

// Images deleted from the repository (2026-10-30, replaced by the count-free og-image-v2.png).
// They were served as immutable for a year, and Pages can keep answering a deleted immutable
// file with its old bytes from a cache that a zone purge does not reach, so they are refused here.
const RETIRED_FILES = new Set(["/og-image.png"]);

// Matched on the decoded, slash-collapsed, lower-cased path, because the asset
// server also answers /locales%2Fes.json and //locales/es.json.
function isRepoOnly(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return true; // malformed escapes never name a real page
  }
  path = path.replace(/\/{2,}/g, "/").toLowerCase();
  if (REPO_ONLY_FILES.has(path) || RETIRED_FILES.has(path)) return true;
  if (REPO_ONLY_PREFIXES.some((prefix) => path.startsWith(prefix))) return true;
  // dotfiles and dot-segments (.gitignore, .github/, ..), but keep /.well-known/ usable
  return path.split("/").some((seg) => seg.startsWith(".") && seg !== ".well-known");
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.hostname === OLD_HOST) {
    url.hostname = NEW_HOST;
    return Response.redirect(url.toString(), 301);
  }
  if (isRepoOnly(url.pathname)) {
    // A path that cannot exist makes Pages answer with 404.html, as for any unknown URL.
    const missing = await env.ASSETS.fetch(new URL("/__not_found__", url).toString());
    return new Response(missing.body, { status: 404, headers: missing.headers });
  }
  const r = INGREDIENT.exec(url.pathname);
  if (r && Object.prototype.hasOwnProperty.call(ALIASES, r[2])) {
    url.pathname = `${r[1] || ""}/ingredients/${ALIASES[r[2]]}`;
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
