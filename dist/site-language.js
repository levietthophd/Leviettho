// Keep the same section in view when moving between language editions.
const correspondingSections = new Set([
  '#dau-trang', '#gioi-thieu', '#cong-trinh', '#lien-he',
  '#van-hoa', '#xa-hoi', '#di-san',
]);
const languageLinks = [...document.querySelectorAll('.language-switch a')];
const languagePages = languageLinks.map(link => link.getAttribute('href'));

function syncLanguageLinks() {
  const hash = correspondingSections.has(location.hash) ? location.hash : '';
  languageLinks.forEach((link, index) => {
    link.setAttribute('href', languagePages[index] + hash);
  });
}
syncLanguageLinks();
window.addEventListener('hashchange', syncLanguageLinks);
