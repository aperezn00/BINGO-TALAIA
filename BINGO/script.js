const carton = document.getElementById("carton");


// Crear números aleatorios sin repetir
function generarNumeros(min, max, cantidad) {

    let numeros = [];

    while (numeros.length < cantidad) {

        let numero = Math.floor(Math.random() * (max - min + 1)) + min;

        if (!numeros.includes(numero)) {
            numeros.push(numero);
        }
    }

    return numeros.sort((a,b)=>a-b);
}


// Crear un cartón nuevo
function crearCarton() {

    const B = generarNumeros(1,15,5);
    const I = generarNumeros(16,30,5);
    const N = generarNumeros(31,45,5);
    const G = generarNumeros(46,60,5);
    const O = generarNumeros(61,75,5);

    N[2] = "★";

    return [B,I,N,G,O];
}


// Mostrar el cartón
function mostrarCarton(datos) {

    carton.innerHTML = "";

    for (let fila = 0; fila < 5; fila++) {

        for (let columna = 0; columna < 5; columna++) {

            const casilla = document.createElement("div");

            casilla.classList.add("casilla");

            casilla.textContent = datos[columna][fila];


            casilla.addEventListener("click", ()=> {
                casilla.classList.toggle("marcada");
            });


            carton.appendChild(casilla);

        }
    }
}


// ============================
// BINGO TALAIA
// Guardar el cartón
// ============================


let miCarton = localStorage.getItem("bingoTalaia");


if (miCarton) {

    // Ya existe un cartón guardado
    miCarton = JSON.parse(miCarton);

} else {

    // Primera vez que entra
    miCarton = crearCarton();

    localStorage.setItem(
        "bingoTalaia",
        JSON.stringify(miCarton)
    );
}


// Pintar el cartón

mostrarCarton(miCarton);