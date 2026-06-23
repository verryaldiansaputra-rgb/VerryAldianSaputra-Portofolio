const heroButton = document.getElementById('hero-button');
const taglineWords = document.querySelectorAll('.tagline-word');

heroButton.addEventListener('click', (event) => {
  event.preventDefault();
  document.body.classList.add('enter-world');
  setTimeout(() => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.body.classList.remove('enter-world'), 1200);
  }, 120);
});

taglineWords.forEach((word) => {
  word.addEventListener('mouseenter', () => word.classList.add('active'));
  word.addEventListener('mouseleave', () => word.classList.remove('active'));
});

document.querySelectorAll('.job').forEach((job) => {
  job.addEventListener('click', () => job.classList.toggle('active'));
});

function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach((el) => {
    const triggerPoint = window.innerHeight - 90;
    if (el.getBoundingClientRect().top < triggerPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
