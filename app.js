// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Arreglo global para guardar los nombres
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del amigo secreto';
let Orden = document.querySelector('h2');
Orden.innerHTML = "Digita el nombre de tus amigos"; 



let amigos = [];

// Función para agregar amigo
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    // Validar que no esté vacío o repetido
    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Ese nombre ya está en la lista.");
        return;
    }

    // Agregar a la lista
    amigos.push(nombre);

    // Limpiar el input
    input.value = "";

    // Actualizar la lista visual
    actualizarListaAmigos();
}

// Función para mostrar la lista en el DOM
function actualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; // Limpiar antes de volver a llenar

    amigos.forEach((amigo) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para elegir un nombre aleatorio
function generarNombreAleatorio() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ""; // Limpiar resultados anteriores

    if (amigos.length < 2) {
        alert("Necesitas al menos 2 amigos para sortear.");
        return;
    }

    // Elegir un nombre aleatorio
    const indice = Math.floor(Math.random() * amigos.length);
    const nombreAleatorio = amigos[indice];

    const li = document.createElement('li');
    li.textContent = `Amigo secreto: ${nombreAleatorio}`;
    resultado.appendChild(li);
}
function reiniciarJuego() {
    if (confirm("¿Estás seguro de que quieres reiniciar el juego? Se borrarán todos los nombres.")) {
        amigos = []; // Vaciar la lista
        actualizarListaAmigos(); // Limpiar visualmente la lista
        document.getElementById('resultado').innerHTML = ""; // Limpiar resultado
        document.getElementById('amigo').value = ""; // Limpiar input
    }
}
