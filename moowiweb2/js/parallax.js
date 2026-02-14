const z1Elements = document.querySelectorAll('.z1');
const z2Elements = document.querySelectorAll('.z2');
const z3Elements = document.querySelectorAll('.z3');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;

  // Z1 – tło wolno
  z1Elements.forEach(el => {
    el.style.transform = `translateY(${scrollTop * 0.1}px)`;
  });

  // Z2 – overlay / jedwab – szybciej
  z2Elements.forEach(el => {
    el.style.transform = `translateY(${scrollTop * 0.2}px)`;
    el.style.opacity = Math.min(scrollTop / 300, 1);
  });

  // Z3 – winieta / logo – najszybciej
  z3Elements.forEach(el => {
    el.style.transform = `translateY(${scrollTop * 0.3}px)`;
  });
});
