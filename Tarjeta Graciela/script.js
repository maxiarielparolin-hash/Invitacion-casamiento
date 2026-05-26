// CUENTA REGRESIVA

const weddingDate = new Date("Aug 30, 2026 11:00:00").getTime();

setInterval(() => {

  const now = new Date().getTime();

  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

},1000);

const music = document.getElementById("music");

const musicToggle = document.getElementById("music-toggle");

let started = false;

// INICIAR CON PRIMER TOQUE

document.body.addEventListener("click", () => {

  if(!started){

    music.play();

    started = true;

  }

}, { once:true });


// BOTON PLAY / PAUSE

musicToggle.addEventListener("click", () => {

  if(music.paused){

    music.play();

    musicToggle.innerHTML = "🔊";

  }else{

    music.pause();

    musicToggle.innerHTML = "🔇";

  }

});
window.onload = function () {
    window.scrollTo(0, 0);
  }
  
  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  }

  document.getElementById("giftBtn").addEventListener("click", () => {

    document.getElementById("regalo").scrollIntoView({
  
      behavior:"smooth"
  
    });
  
  });