# Changelog

All notable changes to the SuppDB dataset snapshots.

> Counts are stated as **minimums** (e.g. `17,000+`). The dataset is refreshed on a
> recurring schedule, so the live figures only grow — the numbers below stay
> accurate between snapshots.

## Site update — 2026-11-28

- **Vitamin B5 monographs merged**: the free sample names pantothenic acid two ways, "Pantothenic Acid (Vitamin B5)" (21 products) and "Vitamin B5 (Pantothenic Acid)" (4 products), so it had two ingredient pages. `scripts/generate_seo_pages.py` now folds the second spelling into the first (`INGREDIENT_ALIASES`): `/ingredients/pantothenic-acid-vitamin-b5` lists the union, 24 products (SuperNutrition SimplyOne Men lists both spellings and appears once), and the four product pages that used the second spelling link there. The data rows keep the label's own spelling. No page is generated for `/ingredients/vitamin-b5-pantothenic-acid` any more; the old file stays in the repository but is out of the hubs and the sitemap (`scripts/generate_hubs.py`), and `functions/_middleware.js` answers its URL, in English and the four languages and from `.html` or a trailing slash, with a 301 to the merged page. The ingredient directory lists 513 monographs (was 514).
- **Homepage rewritten as a product page**: new sections explain what the dataset is and who it is for, give the row counts of the full dataset and the free sample, list the main columns with type and coverage (from `DATA_DICTIONARY.md`), and say how and when the data is updated, with direct links to both free sample CSVs, Kaggle and Hugging Face. The FAQ has eight questions (was four) and its structured data matches it word for word. Two old answers were wrong and are replaced: the snapshot ships `suppdb_master.sqlite` with six relational tables as CSV and JSON (not `suppdb.sqlite` with `products.csv`, `ingredients.csv` and `brands.csv`), and the free sample holds 2,249 ingredient rows (not "2,250+"); the blend answer no longer says a blend's total mass and a blend hierarchy are recorded, and the PubChem answer no longer says every compound is enriched (about 25% are). The Safety layer sentence that appeared twice in the opening paragraph appears once, and the sample-explorer button no longer shows the full dataset's "115,000+ rows". The Dataset structured data gains `sameAs` (Kaggle, Hugging Face), DataEngineered as creator and publisher, `dateModified` (2026-09-18, edition 2026.09), the columns as `variableMeasured`, both sample CSVs as downloads and both checkout offers ($49 snapshot, $199 Safety layer); `isAccessibleForFree` is now false. Headings no longer skip a level, and the meta description is shorter. Prices and Stripe links are unchanged. All four languages are translated; `locales/glossary.json` keeps the column names verbatim.
- **Shorter title and description on `/stats/`**: `scripts/generate_stats.py` now builds them with `seo_common.fit_title` / `fit_desc` (60 / 155 characters; they were 95 / 255). The page was regenerated from the same 2026-09-18 snapshot, so no figure changed; `data.json` "generated" and the page's `dateModified` read 2026-11-28.
- **Ingredient page headings**: the two panel headings ("NIH PubChem Chemistry", "Commercial Product Dosages") are `h2` instead of `h3`, so no ingredient page skips from `h1` to `h3`. Looks the same.

## Site update — 2026-11-09

- **Kaggle publish instructions** (`kaggle/README.md`, section 1): the first-publish command uploaded from `-p kaggle/dataset`, which section 3 already says fails on Windows: the CLI's resume-cache file name keeps the `/`, and the command stops with `Errno 2` before the dataset is created. Section 1 now stages the files in a one-word folder, as section 3 does. No site or data change.

## Site update — 2026-11-07

- **Kaggle update instructions** (`kaggle/README.md`, section 3): the `datasets version` command no longer ends in `-d`. In the Kaggle CLI that flag is `--delete-old-versions`: it deletes the dataset's older versions, not "remote files not present in the staging folder" as the README said. The command now runs from a one-word staging folder that holds both CSVs and `dataset-metadata.json`, because `-p kaggle/dataset` stops with `Errno 2` on Windows (seen on the FloraDB sample's upload on 2026-11-07): the CLI names its resume-cache file after the path of each uploaded file, and a `/` in it points into a cache folder that does not exist. The section also says what a version upload changes (the data files and the card's description, subtitle and keywords) and what it leaves alone (title, licence, column notes), and has the live card compared with `kaggle/dataset/dataset-metadata.json` before uploading, since the upload overwrites it. The Files table now lists `interactions_sample.csv` too. No data or page change.
- **More repository files off the website**: the site still served the Kaggle upload folder (`/kaggle/`), `examples/load_sample.py`, `assets/README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and the i18n tool's marker file in each language folder (`/es/_i18n-generated.txt` and its `de`, `fr`, `pt-br` copies). They now answer the site's normal 404 page and stay available here on GitHub. The list also refuses `/notebooks/` and `/tests/` should this repository add them. Files the site links stay served: `DATA_DICTIONARY.md` (linked from `llms.txt`), `LICENSE`, the free samples, `/stats/` and its `data.json`, `llms.txt` and the sitemap. No page or data changes (2026-11-07).

## Site update — 2026-11-06

- **Pricing card no longer names an edition**: the homepage pricing card and licence note said "Snapshot 2026.09", but buyers get the newest monthly build, so the label fell behind with every refresh. They now read "Monthly snapshot" and "Latest monthly snapshot" (English and the four translations); the README badge and the data dictionary's heading no longer name an edition either.
- **"One-time download" became "One-time purchase"**: the download page stays valid for re-downloads, so the download is not one-time; the payment is.

## Site update — 2026-10-30

- **New social card, no counts**: the image shown when the site is shared, and in search and app results, still read "17,000+ real products" and "115,000+ ingredient records". It also showed the retired address `supplements-nootropics-suppdb.pages.dev`. The new `og-image-v2.png` shows `suppdb.dataengineered.io` and no counts, only what does not change between snapshots. It lists: NIH DSLD labels, PubChem chemistry, doses normalized to mg, proprietary blends flagged, InChIKey canonicalization, source URL on every record. Every page reference moved to the new file: the homepage and the statistics page, in English and 4 languages, their JSON-LD, the web manifest and the service worker. The new service-worker cache name drops the old copy. PNGs are cached as immutable for a year, so the old `og-image.png` is deleted and now answers 404 (2026-10-30).
- **Kaggle cover redrawn**: `assets/kaggle-cover.png` (README banner and Kaggle cover) had the same old address and count. It is redrawn in the same style, without counts (2026-10-30).
- **Card renderer**: `scripts/render_cards.py` draws both images, so a later change starts from the source instead of an edited PNG (2026-10-30).

## Site update — 2026-10-29

- **Safety layer checkout on its own product**: the $199 Safety & Interaction Layer button now opens a new Stripe checkout (`buy.stripe.com/4gM9AU5t61IGdM7fuU3840l`) on the homepage (English + 4 languages), the README, `llms.txt` and the Kaggle metadata file. The old checkout was set up on the $49 catalog's Stripe product, so a Safety buyer's checkout page and receipt showed the catalog's name and description. The new one shows "SuppDB Safety & Interaction Layer". The price, the files and the download are unchanged (2026-10-29).
- **Safety layer delivery wording corrected**: the Safety tier said "Delivered by email within 24 h", but it has always been an instant download after payment, from a download page that stays valid for re-downloads. Its pricing card (English + 4 languages) now says so. The $49 catalog is still delivered by email, and its wording is unchanged (2026-10-29).

## Site update — 2026-10-02

- **Kaggle starter notebook prints the file name, not the full path**: Kaggle now mounts an attached dataset under a path that includes the owner's account name, and the notebook's first cell printed that whole path. It now prints only the sample's file name (`Loaded: suppdb_sample.csv`). That one line of `kaggle/notebook/suppdb-starter-notebook.ipynb` changed, and the notebook was re-run on Kaggle (version 7) (2026-10-02).

## Site update — 2026-10-01

- **Sitemap dates follow page content**: `scripts/seo_common.py` (shared by the DataEngineered sites) dates each sitemap entry by the last commit that changed the page itself. It compares pages without line-ending differences and without the markup the translation build owns (language alternates and the header and footer language menus), and skips commits that only moved that markup, so regenerating an unchanged page keeps its date instead of taking the day of the run. No page or sitemap change in this update (2026-10-01).

## Site update — 2026-09-29

- **Kaggle metadata file**: `kaggle/dataset/dataset-metadata.json` now carries the live Kaggle subtitle, description (with the Safety layer section), keyword order, sources list and update frequency. Its column list follows the actual CSV: the three Safety-layer teaser columns (`product_max_pct_ul`, `product_over_ul_flag`, `product_interaction_count`) and `interactions_sample.csv` are now described (2026-09-29).
- **Site name**: the licence attribution, the Kaggle dataset description and starter notebook, and `assets/README.md` now name `suppdb.dataengineered.io` instead of `suppdb.net`. No page or data change (2026-09-29).
- **Security policy link**: `SECURITY.md` showed the site link as `suppdb.net`; it now shows `suppdb.dataengineered.io`, the address the link already pointed to (2026-09-29).
- **Visit counts**: Cloudflare Web Analytics adds its cookie-free page-view beacon to every page. The beacon loaded, but the Content-Security-Policy in `_headers` did not list the address it reports to, so browsers blocked every report and no visits were counted since Web Analytics was switched on (2026-09-05). `connect-src` now also allows `https://cloudflareinsights.com`. No other source is added.
- **Safety layer description names all its automated sources**: the homepage (English + 4 languages) and README now say the hand-verified core is joined by entries auto-extracted from FDA drug labels **and NIH ODS fact sheets**. The current Safety download (Snapshot 2026.09) holds 1,326 fact-sheet rows that the description did not mention. The README no longer says every interaction names a mechanism: the hand-verified core does, the automated rows leave it empty. In the 2026.09 download the fact-sheet rows share the `clinical` evidence grade with the hand-verified core, so filter on a non-empty `mechanism` to get the hand-verified set there. No figure changed (2026-09-29).

## Site update — 2026-09-28

- **Chart titles on `/stats/`**: every chart's built-in title and description (what a screen reader announces for the chart) used the same two ids, `t` and `d`, repeated once per chart, so the page had duplicate ids and every chart was announced with the first chart's title. The ids now carry the chart's name (`t-top-ingredients` / `d-top-ingredients`, and so on) on the page and in the downloadable SVGs under `/stats/charts/`. `scripts/stats_common.py` is the current portfolio copy, which writes them on the next regeneration; the committed page and SVGs were patched to exactly what it writes, without regenerating (no figure, date or `data.json` changes).
- **Repository files off the website**: the translation catalogs (`/locales/`), the build scripts (`/scripts/`), `i18n.config.json`, `README.md`, `vercel.json` and the dotfiles belong to this repository, not to the website, but the site served them as plain files. They now answer the site's normal 404 page (also when requested as `/locales%2Fes.json` or `//locales/es.json`) and stay available here on GitHub. Pages, data files, samples, `llms.txt` and the sitemap are unchanged (2026-09-28).
- **Safety layer claim corrected to 8,300+ interactions (was 8,800+)** on the homepage (English + 4 languages), README and `llms.txt`. The Safety download buyers receive (Snapshot 2026.09, built 2026-09-20) holds 8,364 interaction rows: 2,678 hand-verified, 4,360 cited from FDA (DailyMed) drug labels and 1,326 extracted from NIH ODS fact sheets. 2026.08 held 8,827; 2026.09 drew its label-cited rows from 300 FDA drug labels instead of 500. The 7,038 rows in the 2026.09 entry below describe the 2026-09-18 build; the Safety download comes from the 2026-09-20 rebuild. No other figure changed (2026-09-28).

## Site update — 2026-09-27

- **Translated Dataset markup**: on the Spanish, German, French and Portuguese pages the Dataset structured data now names its English original in `sameAs` (next to any existing `sameAs` links), so dataset search can tie the language copies to one canonical entry. English pages and all visible text are unchanged (2026-09-27).
- **Section links**: the homepage (English + 4 languages) and the `/stats/` pages carry the shared portfolio section-links snippet (`scripts/section_links.py`). It sets `scroll-padding-top` to the sticky header's live height, so `#metrics`, `#explorer`, `#pricing` and the other sections are no longer hidden under the header on arrival (desktop and phones). On a fresh navigation it also lands the visitor on the section again after the web fonts swap in. The "Embed this chart" snippets on `/stats/` now link each chart's own anchor `#fig-<slug>`. Before, 8 of the 9 charts' `#<slug>` matched no element, and `#forms` hit the section rather than the chart. `scripts/stats_common.py` was re-copied from the portfolio, which added `scripts/section_links.py`; the stats page was patched in place, not regenerated, so no figures or dates changed. Visible text is unchanged (2026-09-27).

## Site update — 2026-09-20

- **Sale attribution**: every Stripe buy link carries `?client_reference_id=<brand>_<lang>_<surface>` (`home` / `landing`); the i18n build swaps the language token per locale and the delivery worker prints the id in the order email. Stripe does not store UTM parameters, so this is the only per-page attribution that reaches the order record (2026-09-20).

## 2026.09 — 2026-09-18

- Manifest grown to 26,500 NIH DSLD labels (25,631 ingested; 841 skipped for having no active ingredients, 28 refused for an unknown IU→mg factor); **18,000+** products from **2,200+** brands after de-duplication.
- **144,000+** active-ingredient records, **86,000+** compound name variants, **17,000+** compounds.
- Safety layer rebuilt: 8,575 products scored against NIH DRI upper limits (1,434 over a limit), 7,038 interaction rows, 956 contraindications, 45 WADA compound flags.
- `/stats/` regenerated from this snapshot (retrieved 2026-09-18).

## 2026.07 — 2026-07-06

- Initial public snapshot.
- **17,000+** real supplement & nootropic products from **2,000+** brands.
- **115,000+** active-ingredient records, every dose **normalized to milligrams** (substance-specific IU handling).
- **40,000+** proprietary-blend ingredient flags (undisclosed per-serving dose).
- **NIH PubChem chemistry** on 4,000+ compounds: CID, molecular formula, molecular weight, canonical SMILES, InChIKey (+ InChIKey canonicalization of name variants).
- **NIH DRI reference intakes** (RDA / upper limit) where an official value exists; NULL otherwise.
- Built exclusively from public-domain **NIH DSLD** labels; per-record provenance via `dsld_label_id`, `source_url`, `dataset_version`.

Full dataset & updates: [suppdb.dataengineered.io](https://suppdb.dataengineered.io)
