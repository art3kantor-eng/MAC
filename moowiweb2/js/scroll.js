const sections = document.querySelectorAll('.section');

let isScrolling;
window.addEventListener('scroll', () => {
  window.clearTimeout(isScrolling);
  isScrolling = setTimeout(() => {
    const scrollPos = window.scrollY;
    let closest = Array.from(sections).reduce((prev, curr) => {
      return Math.abs(curr.offsetTop - scrollPos) < Math.abs(prev.offsetTop - scrollPos) ? curr : prev;
    });
    closest.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 150); // delikatniejsze przyciąganie
});
