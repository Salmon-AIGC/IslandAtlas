function openHelp() {
  const item = document.getElementById(location.hash.slice(1));
  if (item?.tagName !== 'DETAILS') return;
  item.open = true;
  item.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', openHelp);
document.querySelectorAll('a[href="#network"], a[href="#verify"]').forEach(a => {
  a.addEventListener('click', () => { document.querySelector(a.hash).open = true; });
});
openHelp();

const viewer = document.getElementById('viewer');
if (viewer.showModal) {
  document.querySelectorAll('.frames a').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const img = viewer.querySelector('img');
    img.alt = a.querySelector('img').alt;
    img.src = a.href;
    viewer.querySelector('p').textContent = a.textContent.trim();
    viewer.showModal();
  }));
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
}
