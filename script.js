const btn = document.getElementById('toggleBtn');
const bg = document.getElementById('themeBg');

btn.addEventListener('click', () => {
  bg.classList.toggle('bg-black');
  bg.classList.toggle('bg-white');

  btn.classList.toggle('bg-white');
  btn.classList.toggle('text-black');
});