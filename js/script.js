const imagen = document.getElementById("imagen");
const audio = document.getElementById("audio");
const icono = document.getElementById("icono");

imagen.addEventListener("click", ()=>{
    if (audio.paused){
        audio.currentTime = 0;
        audio.play();
        icono.textContent = "⏸️";
    } else {
        audio.pause();
        icono.textContent = "▶️";
    }
});