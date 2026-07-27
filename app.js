const audioOculto = document.getElementById('audioOculto');
const btnPlay = document.getElementById('btnPlay');
const btnPause = document.getElementById('btnPause');

btnPlay.addEventListener('click', () => {
  audioOculto.play();
});

btnPause.addEventListener('click', () => {
  audioOculto.pause();
});