// Preserve case study links shared before the portfolio moved to separate pages.
function openLegacyCase() {
  const target = document.getElementById(window.location.hash.slice(1));
  const caseLink = target?.matches(".card") ? target.querySelector("h3 a") : null;
  if (caseLink) {
    window.location.replace(caseLink.href);
  }
}

window.addEventListener("hashchange", openLegacyCase);
openLegacyCase();
