console.log("Guía JavaScript iniciada");

// Tema 1: variables, let, const, tipos de datos.
// Necesidad:
// Un juego necesita guardar los datos iniciales de un jugador.
// Consigna:
// Crear variables para guardar: nombre, edad, vida, puntaje, si está activo o no.
// Mostrar todos los valores por consola.

const nombre = "Luna";
let edad = 18;
let vida = 100;
let puntaje = 0;
let estaActivo = true;

console.log(nombre, edad, vida, puntaje, estaActivo);

// Tema 2: operadores matemáticos.
// Consigna:
// Crear estas variables:

let puntosBase = 100;
let bonus = 50;
let penalizacion = 20; 

let puntajeFinal = puntosBase + bonus - penalizacion;

// Tema 3: conversión de datos.
// Necesidad:
// Los datos que vienen desde un input llegan como texto, pero muchas veces necesitamos usarlos como números.
// Consigna:
// Tomar el valor del input dato, convertirlo a número y sumarle 10.

const input = document.getElementById("dato");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
 const valor = input.value;

 const numero = Number(valor);

 const resultado = numero + 10;

 mensaje.textContent = "Resultado:" + resultado;
});

// Convertir valor a número
// Sumar 10
// Mostrar el resultado en pantalla

// Tema 4: condicional if.
// Consigna: Crear una variable edad. Si la edad es mayor o igual a 13, mostrar: "Puede jugar". Si no, mostrar: "No puede jugar todavía"
let edad
if (edad > 13) {
    console.log ("Puede jugar")
} else (edad < 13) 
    console.log ("No puede jugar todavía")


// Tema 5: if, else if, else.
// Necesidad:
// El juego debe mostrar diferentes mensajes según la vida del jugador.
// Consigna: Crear una variable vida.
// Si la vida es mayor a 70, mostrar: “Jugador en buen estado”
// Si está entre 30 y 70, mostrar: “Jugador herido”
// Si está entre 1 y 29, mostrar: “Jugador en peligro”
// Si es 0, mostrar: “Game Over”

let vida = 100
if (vida > 70) {
    console.log ("Jugador en buen estado")
} else if (vida >= 30 && vida <= 70) {
    console.log ("Jugador herido")
} else if (vida > 1 && vida < 29) {
    console.log ("JUgador en peligro")
} else (vida = 0)
    console.log ("GAME OVER!")


// Tema 6: switch.
// Consigna:
// Crear una variable opcion.
// Valores posibles:
// "iniciar"
// "configuracion"
// "creditos"
// "salir"
// Usar switch para mostrar un mensaje distinto según la opción elegida.

let opcion = "iniciar";

switch (opcion) {
 case "iniciar":
    console.log ("Inicio");
    break;
 case "configuracion":
    console.log ("Configurar datos");
    break;
 case "créditos":
    console.log ("Créditos");
    break;
 case "salir":
    console.log ("Saliendo");
break;
}


// Tema  7: bucle for.
// Necesidad:
// Antes de comenzar una partida, queremos mostrar una cuenta regresiva.
// Consigna:
// Usar un bucle for para mostrar:
// 3
// 2
// 1
// ¡Comienza!

for (let i= 3; i >= 1; i--) {
    console.log(i);
}
console.log("¡Comienza!");

// Tema 8: acumuladores.
// Consigna:
// Crear una variable puntajeTotal en 0.
// Usar un bucle para sumar 10 puntos durante 5 rondas.

let puntajeTotal = 0;

for (let ronda = 1; ronda <= 5; ronda++) {
 puntajeTotal += 10;
}

console.log(puntajeTotal);

// Tema 9: arrays.
// Necesidad:
// Un jugador tiene varios objetos en su inventario.
// Consigna:
// Crear un array llamado inventario con al menos 5 objetos.
// Mostrar por consola:
// el primer objeto
// el último objeto
// la cantidad total de objetos

const inventario = ["espada", "poción", "llave", "escudo", "mapa"];

for (let i = 0; i < inventario.length; i++) {
    console.log(inventario[i]);
}

// Tema 10: arrays + bucles.
// Consigna:
// Recorrer el array inventario usando un for y mostrar cada objeto por consola.

const inventario = ["espada", "poción", "llave", "escudo"];


// Tema 11: push, pop, shift.
// Necesidad:
// Durante una partida, el jugador puede ganar o perder objetos.
// Consigna:
// Crear un array vacío llamado mochila.
// Luego:
// Agregar "linterna".
// Agregar "comida".
// Agregar "mapa".
// Quitar el último elemento.
// Mostrar la mochila final.

let mochila = [];

// Tema 12: includes.
// Consigna:
// Crear un array inventario.
// Verificar si contiene "llave".
// Si la tiene, mostrar:
// La puerta se abre
// Si no, mostrar:
// Necesitás una llave

let inventario = ["espada", "poción", "llave", "escudo"];

if (inventario.includes("llave")) {
    console.log("La puerta se abre")
} else {
    console.log("Necesitás una llave");
}

// Tema 13: funciones.
// Necesidad:
// No queremos repetir código cada vez que saludamos a un usuario.
// Consigna:
// Crear una función saludarUsuario(nombre) que reciba un nombre y muestre:
// Bienvenido/a, nombre

function saludarUsuario(nombre) {
 console.log("Bienvenido/a," + nombre);
}

saludarUsuario("Milo");

// Tema 14: funciones con parámetros y retorno.
// Consigna:
// Crear una función calcularVidaRestante(vida, danio) que devuelva la vida restante.

function calcularVidaRestante(vida, danio) {
 return vida - danio;
}

let resultado = calcularVidaRestante(100, 30);
console.log(resultado);

// Tema 15: funciones flecha.
// Necesidad:
// JavaScript permite escribir funciones de una manera más corta y moderna.
// Consigna:
// Crear una arrow function llamada sumar que reciba dos números y devuelva el resultado.

const sumar = (a, b) => {
 return a + b;
};

console.log(sumar(10, 5));

// Tema 16: objetos.
// Consigna:
// Crear un objeto jugador con estas propiedades:
// nombre
// vida
// energia
// nivel
// inventario
// Mostrar cada propiedad por consola.

const jugador = {
 nombre: "Luna",
 vida: 100,
 energia: 80,
 nivel: 1,
 inventario: ["espada", "poción"]
};

console.log("Nombre:", jugador.nombre);
console.log("Vida:", jugador.vida);
console.log("Energía:", jugador.energia);
console.log("Nivel:", jugador.nivel);
console.log("Inventario:"; jugador.inventario);


// Tema 17: objetos y actualización de datos.
// Necesidad:
// El jugador gana experiencia, sube de nivel y obtiene monedas.
// Consigna:
// Crear un objeto jugador con:

const jugador = {
 nombre: "Kai",
 nivel: 1,
 monedas: 0
};

// Luego:
// Aumentar el nivel en 1.
// Sumar 50 monedas.
// Mostrar el objeto actualizado.

// Tema 18: arrays + objetos.
// Consigna:
// Crear un array de personajes. Cada personaje debe tener:
// nombre
// vida
// tipo
// nivel
// Luego recorrer el array y mostrar una frase por cada personaje.

const personajes = [
 { nombre: "Luna", vida: 100, tipo: "maga", nivel: 3 },
 { nombre: "Kai", vida: 120, tipo: "guerrero", nivel: 4 },
 { nombre: "Nina", vida: 90, tipo: "arquera", nivel: 2 }
];

// Tema 19: filter.
// Necesidad:
// Queremos obtener solo los personajes que tengan nivel mayor o igual a 3.
// Consigna:
// Usar filter para crear un nuevo array llamado personajesFuertes.

const personajesFuertes = personajes.filter((personaje) => {
 // completar
});

// Mostrar el resultado por consola.

// Tema 20: map.
// Consigna:
// A partir del array personajes, crear un nuevo array que contenga solo los nombres.
const nombres = personajes.map((personaje) => {
 // completar
});

console.log(nombres);

// Tema 21: find.
// Necesidad:
// El sistema necesita encontrar los datos de un personaje específico.
// Consigna:
// Buscar el personaje llamado "Kai" dentro del array personajes.

const personajeEncontrado = personajes.find((personaje) => {
 // completar
});

console.log(personajeEncontrado);

// Tema 22: reduce.
// Consigna:
// Usar reduce para calcular la vida total de todos los personajes.

const vidaTotal = personajes.reduce((acumulador, personaje) => {
 // completar
}, 0);

console.log(vidaTotal);

// Tema 23: DOM.
// Necesidad:
// Queremos cambiar el contenido del HTML usando JavaScript.
// Consigna:
// Seleccionar el elemento mensaje y mostrar el texto:
// Bienvenido a la guía de JavaScript
const mensaje = document.getElementById("mensaje");

mensaje.textContent = "Bienvenido a la guía de JavaScript";

// Desafío extra:
// Cambiar también el color del texto desde JavaScript.

// Tema 24: eventos.
// Consigna:
// Usar el botón btn.
// Cada vez que se haga clic, sumar 10 puntos y mostrar el puntaje en pantalla.
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

let puntos = 0;

boton.addEventListener("click", function () {
 // sumar puntos
 // mostrar resultado
});

// Tema 25: inputs, eventos y condicionales.
// Necesidad:
// Antes de iniciar, el usuario debe ingresar su nombre.
// Consigna:
//  Usar el input dato.
//  Si está vacío, mostrar:
// Ingresá un nombre para continuar
// Si tiene texto, mostrar:
// Bienvenido/a, nombre
const input = document.getElementById("dato");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
 // validar input
});

// Tema 26: localStorage, JSON.
// Consigna:
// Crear un objeto jugador con nombre y puntaje.
// Guardarlo en localStorage usando JSON.stringify.
// Luego recuperarlo usando JSON.parse.

const jugador = {
 nombre: "Luna",
 puntaje: 1500
};

// guardar en localStorage

// recuperar desde localStorage

// mostrar por consola





