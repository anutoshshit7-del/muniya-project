const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  faders.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});

/* typewriter */
const text = `Muniya…  
I didn’t plan this…  
but somewhere along the way…  
you became everything 💖`;

let started = false;

function typeEffect() {
  if (started) return;
  started = true;

  let i = 0;
  const el = document.getElementById("typeText");

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    }
  }
  typing();
}

window.addEventListener("scroll", () => {
  const final = document.getElementById("finalSection");
  if (final.getBoundingClientRect().top < window.innerHeight - 100) {
    typeEffect();
  }
});