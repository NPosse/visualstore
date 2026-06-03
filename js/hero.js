const words = [

"REMERAS",
"TAZAS",
"BUZOS",
"GORRAS",
"TU IDEA"

];

const text =
document.querySelector(
".hero-words span"
);

let current = 0;

setInterval(()=>{

text.style.opacity=0;

text.style.transform=
"translateY(10px)";

setTimeout(()=>{

current++;

if(
current>=words.length
){

current=0;

}

text.textContent=
words[current];

text.style.opacity=1;

text.style.transform=
"translateY(0)";


text.classList.add(
"glow"
);


setTimeout(()=>{

text.classList.remove(
"glow"
);

},450);

},250);

},2500);