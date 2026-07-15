// Botón volver arriba

const boton = document.createElement("button");

boton.id="top";

boton.innerHTML="↑";

document.body.appendChild(boton);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

boton.style.display="block";

}else{

boton.style.display="none";

}

});

boton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


// Animación al aparecer

const cards=document.querySelectorAll(".card");

const mostrar=()=>{

cards.forEach(card=>{

const posicion=card.getBoundingClientRect().top;

if(posicion<window.innerHeight-100){

card.style.opacity="1";

card.style.transform="translateY(0)";

}

});

}

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".8s";

});

window.addEventListener("scroll",mostrar);

mostrar();