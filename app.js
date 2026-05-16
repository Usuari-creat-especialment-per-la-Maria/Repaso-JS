document.addEventListener("DOMContentLoaded", () => {


    const botonEvento = document.getElementById("btn-evento");
    const textoEvento = document.getElementById("txt-evento");

    botonEvento.addEventListener("click", () => {
        textoEvento.textContent = "¡Comprobado! El Listener ha capturado el evento click con éxito.";
        textoEvento.style.color = "green";
        textoEvento.style.fontWeight = "bold";
    });



    const botonMath = document.getElementById("btn-math");
    const resultadoMath = document.getElementById("res-math");

    botonMath.addEventListener("click", () => {
        const numeroAleatorio = Math.floor(Math.random() * 100) + 1;
        resultadoMath.textContent = `Número generado: ${numeroAleatorio}`;
    });



    const formulario = document.getElementById("mi-formulario");
    const inputNombre = document.getElementById("input-nombre");
    const resultadoForm = document.getElementById("res-formulario");

    formulario.addEventListener("submit", (evento) => {a
        evento.preventDefault(); 
        
        const nombre = inputNombre.value; 
        
        resultadoForm.textContent = `¡Formulario procesado! Éxito al guardar al estudiante: ${nombre}`;
        resultadoForm.style.color = "blue";
        
        inputNombre.value = ""; 
    });

});