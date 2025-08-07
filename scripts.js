const form = document.querySelector(".formulario-fale-conosco")
const mascara = document.querySelector(".mascara-formulario")

mascara.addEventListener('click', cliqueiNaMascara) 

function mostrarForm(){
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
}

function cliqueiNaMascara() {
    mascara.style.visibility = "hidden"; // Esconde a máscara
    form.style.left = "-100%"
}