console.log("Guía JavaScript iniciada");

// Tema 1: variables, let, const, tipos de datos.

const nombre = "Luna";
let edad = 18;
let vida = 100;
let puntaje = 0;
let estaActivo = true;

console.log(nombre, edad, vida, puntaje, estaActivo);

// Tema 2: operadores matemáticos.

let puntosBase = 100;
let bonus = 50;
let penalizacion = 20; 

let puntajeFinal = puntosBase + bonus - penalizacion;

console.log("Puntaje final:", puntajeFinal);

// Tema 3: conversión de datos.

const input = document.getElementById("dato");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
 const valor = input.value;

 const numero = Number(valor);

 const resultado = numero + 10;

 mensaje.textContent = "Resultado:" + resultado;
});

// Tema 4: condicional if.

let edad
if (edad > 13) {
    console.log ("Puede jugar")
} else (edad < 13) 
    console.log ("No puede jugar todavía")


// Tema 5: if, else if, else.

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

for (let i= 3; i >= 1; i--) {
    console.log(i);
}
console.log("¡Comienza!");

// Tema 8: acumuladores.

let puntajeTotal = 0;

for (let ronda = 1; ronda <= 5; ronda++) {
 puntajeTotal += 10;
}

console.log(puntajeTotal);

// Tema 9: arrays.


import { inventario } from "./data.js";

console.log("Primer objeto:", inventario[0]);

console.log("último objeto:", inventario[inventario.length - 1]);

console.log("Cantidad de objetos:", inventario.length)

const inventario = ["espada", "poción", "llave", "escudo", "mapa"];


// Tema 10: arrays + bucles.


const inventario = ["espada", "poción", "llave", "escudo"];

for (let i = 0; i < inventario.length; i++) {
    console.log(inventario[i]);
}


// Tema 11: push, pop, shift.

let mochila = [];

mochila.push("Linterna");
mochila.push("Comida");
mochila.push("Mapa");

mochila.pop();

console.log(mochila);


// Tema 12: includes.


let inventario = ["espada", "poción", "llave", "escudo"];

if (inventario.includes("llave")) {
    console.log("La puerta se abre")
} else {
    console.log("Necesitás una llave");
}

// Tema 13: funciones.

function saludarUsuario(nombre) {
 console.log("Bienvenido/a," + nombre);
}

saludarUsuario("Milo");

// Tema 14: funciones con parámetros y retorno.

function calcularVidaRestante(vida, danio) {
 return vida - danio;
}

let resultado = calcularVidaRestante(100, 30);
console.log(resultado);

// Tema 15: funciones flecha.

const sumar = (a, b) => {
 return a + b;
};

console.log(sumar(10, 5));

// Tema 16: objetos.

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
console.log("Inventario:", jugador.inventario);


// Tema 17: objetos y actualización de datos.

const jugador = {
 nombre: "Kai",
 nivel: 1,
 monedas: 0
};

jugador.nivel += 1;

jugador.monedas += 50;

console.log(jugador);

// Tema 18: arrays + objetos.

const personajes = [
 { nombre: "Luna", vida: 100, tipo: "maga", nivel: 3 },
 { nombre: "Kai", vida: 120, tipo: "guerrero", nivel: 4 },
 { nombre: "Nina", vida: 90, tipo: "arquera", nivel: 2 }
];

// Tema 19: filter.


import { personajes } from "./data.js";

const personajesFuertes = personajes.filter((personaje) => {
 return personaje.nivel >= 3;
});

console.log(personajesFuertes);


// Tema 20: map.

import { personajes } from "./data.js";

const nombres = personajes.map((personaje) => {
 return personaje.nombre;
});

console.log(nombres);

// Tema 21: find.

import { personajes } from "./data.js";

const personajeEncontrado = personajes.find((personaje) => {
 return personaje.nombre === "Kai"
});

console.log(personajeEncontrado);

// Tema 22: reduce.

import { personajes } from "./data.js";

const vidaTotal = personajes.reduce((acumulador, personaje) => {
 return acumulador + personaje.vida;
}, 0);

console.log(vidaTotal);

// Tema 23: DOM.
const mensaje = document.getElementById("mensaje");

mensaje.textContent = "Bienvenido a la guía de JavaScript";



// Tema 24: eventos.

const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

let puntos = 0;

boton.addEventListener("click", function () {
 puntos += 10;

 mensaje.textContent = "Puntaje:" + puntos;
});

// Tema 25: inputs, eventos y condicionales.

const input = document.getElementById("dato");
const boton = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
    const nombre = input.value;

    if (nombre === "") {
        mensaje.textContent = "Ingrespa un nombre para continuar";
    } else {
        mensaje.textContent = "Bienvenido/a" + nombre;
    }
});


// Tema 26: localStorage, JSON.
const jugador = {
 nombre: "Luna",
 puntaje: 1500
};

localStorage.setItem(jugador, JSON.stringify(jugador));

const jugadorGuardado = JSON.parse(localStorage.getItem("jugador"));

console.log(jugadorGuardado);





