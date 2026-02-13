// Genera número aleatorio entre 1 y 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

function adivinar() {
    let numeroUsuario = Number(document.getElementById("numeroUsuario").value);
    let mensaje = document.getElementById("mensaje");
    intentos++;

    let diferencia = Math.abs(numeroSecreto - numeroUsuario);

    if (numeroUsuario === numeroSecreto) {
        mensaje.textContent = "¡Correcto! Adivinaste el número en " + intentos + " intentos.";
    } 
    else if (diferencia <= 5) {
        mensaje.textContent = "Caliente";
    } 
    else {
        mensaje.textContent = "Frío";
    }
}