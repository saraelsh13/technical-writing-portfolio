// Preserve case study links shared before the portfolio moved to separate pages.
const caseLink = document.querySelector(".card:target h3 a");
if (caseLink) {
  window.location.replace(caseLink.href);
}
