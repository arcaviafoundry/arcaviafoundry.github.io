// Dil: adresteki #tr / #en, sonra sitede seçilen dil, sonra tarayıcının dili
(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("language"); } catch {}
  const hash = location.hash.slice(1);
  const pick = [hash, saved].find(v => v === "tr" || v === "en");
  const show = lang => {
    root.lang = root.dataset.dil = lang;
    document.title = root.dataset[lang === "tr" ? "baslik" : "title"];
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  };
  const first = pick || ((navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en");
  show(first);
  document.addEventListener("DOMContentLoaded", () => {
    show(first);
    document.querySelector(".langs").hidden = false;
    document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
      show(b.dataset.lang);
      history.replaceState(null, "", "#" + b.dataset.lang);
      try { localStorage.setItem("language", b.dataset.lang); } catch {}
    }));
  });
})();
