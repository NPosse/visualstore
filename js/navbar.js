const header =
document.querySelector(
".header"
);

window.addEventListener(
"scroll",
()=>{

if(
window.scrollY>80
){

header.classList.add(
"scrolled"
);

}

else{

header.classList.remove(
"scrolled"
);

}

}
);

const menu =
document.querySelector(
".menu-toggle"
);

const mobile =
document.querySelector(
".mobile-menu"
);

const links =
document.querySelectorAll(
".mobile-menu a"
);


/* ABRIR / CERRAR */

menu.addEventListener(
"click",
()=>{

mobile.classList.toggle(
"active"
);


/* CAMBIAR ICONO */

menu.innerHTML =

mobile.classList.contains(
"active"
)

? "✕"

: "☰";

});


/* CERRAR AL TOCAR */

links.forEach(
(link)=>{

link.addEventListener(
"click",
()=>{

mobile.classList.remove(
"active"
);

menu.innerHTML="☰";

}

);

}
);