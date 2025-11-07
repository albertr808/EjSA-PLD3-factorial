function calcularFactorial(n) {
    // El factorial de 0 y 1 es 1.
    if (n === 0 || n === 1) {
        return 1;
    }

    // Usamos un bucle para calcular el factorial
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado = resultado * i;
    }
    return resultado;
}

/**
 * Función principal para solicitar y validar el dato.
 */
function iniciarCalculo() {
    let numeroUsuario;
    let esNumeroValido = false;

    while (!esNumeroValido) {
        // 1. Solicitar al usuario un número
        const entrada = prompt("Por favor, ingresa un número entero no negativo:");

        // Si el usuario presiona "Cancelar"
        if (entrada === null) {
            console.log("Cálculo cancelado por el usuario.");
            return; // Termina la función
        }

        // 2. Guardar y convertir el dato
        // Usamos Number() para convertir el string del prompt
        numeroUsuario = Number(entrada);

        if (entrada.trim() === '' || isNaN(numeroUsuario)) {
            // Error si no es número
            alert("Error: El dato ingresado no es un número. Inténtalo de nuevo.");
        } else if (!Number.isInteger(numeroUsuario) || numeroUsuario < 0) {
            // Error si es decimal o negativo
            alert("Error: Debes ingresar un NÚMERO ENTERO y NO NEGATIVO.");
        } else {
            // Si todo está bien, salimos del bucle
            esNumeroValido = true;
        }
    }

    // 4. Calcular el factorial
    const resultado = calcularFactorial(numeroUsuario);

    // 5. Imprimir el resultado en la consola
    console.log(`El factorial de ${numeroUsuario} es: ${resultado}`);
    
    // También lo mostramos en un alert para que el usuario lo vea
    alert(`El factorial de ${numeroUsuario} es: ${resultado}`);
}

iniciarCalculo();