const root = document.documentElement;
const languageLinks = [...document.querySelectorAll("[data-language-choice]")];
const toc = document.querySelector(".toc__details");

function activeEdition() {
  return document.querySelector('.edition[data-language="' + root.lang + '"]');
}

// Section boundaries let the reader keep their place when the language changes.
function landmarks(edition) {
  if (!edition) return [];
  const top = (node) => node.getBoundingClientRect().top + window.scrollY;
  return [
    { key: "start", y: top(edition) },
    ...[...edition.querySelectorAll("[data-section]")].map((node) => ({ key: node.dataset.section, y: top(node) })),
    { key: "end", y: top(edition) + edition.offsetHeight },
  ];
}

function readingPosition() {
  const points = landmarks(activeEdition());
  const y = window.scrollY + 80;
  for (let i = 0; i < points.length - 1; i++) {
    if (points[i].y <= y && points[i + 1].y > y) {
      return { key: points[i].key, fraction: (y - points[i].y) / (points[i + 1].y - points[i].y) };
    }
  }
  return null;
}

function restorePosition(position) {
  if (!position) return;
  const points = landmarks(activeEdition());
  const index = points.findIndex((point) => point.key === position.key);
  if (index < 0 || index >= points.length - 1) return;
  const y = points[index].y + position.fraction * (points[index + 1].y - points[index].y) - 80;
  window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
}

function updateInterface() {
  document.title = document.body.dataset[root.lang === "ja" ? "titleJa" : "titleEn"];
  for (const link of languageLinks) {
    if (link.dataset.languageChoice === root.lang) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
    const url = new URL(location.href);
    url.searchParams.set("lang", link.dataset.languageChoice);
    link.href = url.href;
  }
  for (const link of document.querySelectorAll("[data-site-link]")) {
    const url = new URL(link.getAttribute("href"), location.href);
    url.searchParams.set("lang", root.lang);
    link.href = url.href;
  }
}

function chooseLanguage(language) {
  const position = readingPosition();
  root.lang = language;
  try { localStorage.setItem("apc-language", language); } catch { /* The choice also travels in the URL. */ }
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  if (/^#(ja|en)-/.test(url.hash)) {
    const candidate = url.hash.replace(/^#(ja|en)-/, "#" + language + "-");
    url.hash = document.getElementById(decodeURIComponent(candidate.slice(1))) ? candidate : "";
  }
  history.pushState({ language }, "", url);
  updateInterface();
  restorePosition(position);
  document.getElementById("language-status").textContent = language === "ja" ? "日本語で表示しています" : "Showing the English version";
}

for (const link of languageLinks) {
  link.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (root.lang !== link.dataset.languageChoice) chooseLanguage(link.dataset.languageChoice);
  });
}

window.addEventListener("popstate", () => {
  const position = readingPosition();
  root.lang = window.apcResolveLanguage();
  updateInterface();
  restorePosition(position);
});

if (toc) {
  const wide = window.matchMedia("(min-width: 64.0625rem)");
  const layout = () => { toc.open = wide.matches; };
  layout();
  wide.addEventListener("change", layout);
  toc.addEventListener("click", (event) => {
    if (event.target.closest("a") && !wide.matches) toc.open = false;
  });
}

updateInterface();
if (location.hash) {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ""; }
  if (/^(ja|en)-/.test(id)) id = id.replace(/^(ja|en)-/, root.lang + "-");
  const target = document.getElementById(id);
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}
