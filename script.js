const abrir=document.getElementById("abrir");
const contenido=document.getElementById("contenido");
const inicio=document.getElementById("inicio");

const titulo=document.getElementById("titulo");

const musica=document.getElementById("musica");

const carta=document.getElementById("carta");

const btnMensaje=document.getElementById("mensaje");

const texto="¡Feliz Cumpleaños Mi Amor! ❤️";

abrir.onclick=()=>{

inicio.style.display="none";

contenido.classList.remove("oculto");

musica.play();

escribir();

setInterval(crearCorazon,300);

}

function escribir(){

let i=0;

let intervalo=setInterval(()=>{

titulo.innerHTML+=texto[i];

i++;

if(i==texto.length){

clearInterval(intervalo);

}

},90);

}

function crearCorazon(){

const c=document.createElement("div");

c.className="corazon";

c.innerHTML="❤️";

c.style.left=Math.random()*100+"vw";

c.style.animationDuration=(Math.random()*3+3)+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

btnMensaje.onclick=()=>{

carta.classList.remove("oculto");

}