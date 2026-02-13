// juego de adivinar el numero  
let secreto = Math.floor(Math.random() * 100) + 1;

function adivinar() {
    let numero = Number(document.getElementById("numero").value);
    let mensaje = document.getElementById("mensaje");
    intentos++;
    let diferencia = Math.abs(secreto - numero);

    if (numero === secreto) {
        mensaje.textContent = "¡Correcto! Adivinaste el número.";
    } 
    else if (diferencia <= 5) {
        mensaje.textContent = "Estas caliente";
    } 
    else {
        mensaje.textContent = "Estas frío";
    }
}