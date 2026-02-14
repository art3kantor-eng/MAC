document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.ciesielstwo .slide');
  let current = 0;

  if(slides.length > 1){
    setInterval(() => {
      slides.forEach((s, i) => {
        s.style.opacity = i === current ? 1 : 0;
        s.style.transform = i === current ? 'translateX(0)' : 'translateX(100%)';
      });
      current = (current + 1) % slides.length;
    }, 4000); // zmiana co 4s
  }
});
