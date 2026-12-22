// Langue : à la première visite d'une page française, on suit celle du navigateur ; un choix fait dans le menu est retenu.
(function () {
  const CLE = "dueliz.langue";
  const lire = function () { try { return localStorage.getItem(CLE); } catch { return null; } };
  document.querySelectorAll("header nav a").forEach(function (a) {
    a.href += location.search;
    a.addEventListener("click", function () { try { localStorage.setItem(CLE, a.lang); } catch { /* navigation privée */ } });
  });
  let voulue = lire() || (navigator.language || "fr").slice(0, 2).toLowerCase();
  if (voulue !== "fr") voulue = voulue === "es" ? "es" : "en";
  if (document.documentElement.lang === "fr" && voulue !== "fr" && !/bot|crawl|spider/i.test(navigator.userAgent)) {
    location.replace(document.querySelector('header nav a[lang="' + voulue + '"]').href);
    return;
  }

  const boite = document.getElementById("code");
  if (!boite) return;
  const q = new URLSearchParams(location.search);
  const code = (q.get("c") || q.get("code") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const ouvrir = document.getElementById("ouvrir");
  const copier = document.getElementById("copier");
  if (code.length !== 6) {
    boite.textContent = boite.dataset.vide;
    boite.classList.add("vide");
    ouvrir.hidden = copier.hidden = true;
    ouvrir.style.display = copier.style.display = "none";
    return;
  }
  boite.textContent = code;
  ouvrir.href = "dueliz://duel?c=" + code;
  copier.addEventListener("click", function () {
    navigator.clipboard.writeText(code).then(function () { copier.textContent = copier.dataset.fait; }).catch(function () { /* copie refusée : le code reste lisible */ });
  });
})();
