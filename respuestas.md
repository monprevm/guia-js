Pregunta 1:
 ¿Cómo calculamos el puntaje final de una partida?
    Se debe crear una variable para el puntaje final de la partida y, además, crear funciones según los elementos que hacen que aumenten los puntos que tengan un número asignado. Si se ejecuta la función, se suma el número que le fue asignado a la variable que refiere al puntaje final. Este proceso debe repetirse con cada función relacionada a la obtención de puntos hasta que finalice la partida y se pueda mostrar el resultado.

Pregunta 2:
 ¿Cómo validamos si una persona puede ingresar a un juego recomendado para mayores de 13 años?
    Para validar el ingreso de una persona a un juego recomendado para mayores de 13 años, primero se debe crear una variable denominada "edad"; en esta debe crearse un condicional If el cual ayude a identificar la edad ingresada, si esta es mayor a 13, se le permite el acceso al jugador, de lo contrario se le deniega.

Pregunta 3: 
 ¿Cómo podríamos resolver un menú simple de una aplicación o juego?
 

Pregunta 4:
 ¿Cómo sumamos puntos obtenidos en varias rondas?
    

Pregunta 5:
 ¿Cómo mostramos todos los elementos de una lista?

Pregunta 6:
 ¿Cómo sabemos si el jugador tiene una llave?

Pregunta 7:
 ¿Cómo hacemos una función que reciba datos, calcule algo y devuelva un resultado?

Pregunta 8:
 ¿Cómo representamos un jugador con varias características?

Pregunta 9:
 ¿Cómo guardamos varios personajes con sus datos?

Pregunta 10:
 ¿Cómo transformamos un array de objetos en un array más simple?

Pregunta 11:
 ¿Cómo sumamos una propiedad de varios objetos?

Pregunta 12:
 ¿Cómo hacemos que un botón ejecute una acción?

Pregunta 13:
 ¿Cómo hacemos que un botón ejecute una acción?


EJERCICIOS TEÓRICOS:

Tema 27: declaración de variables.
Pregunta 14: 
 ¿Cuál es la diferencia entre let, const y var?
    ¿Cuándo usarías let?
    ¿Cuándo usarías const?
    ¿Por qué actualmente se recomienda evitar var?
        La declaración de variable "var" tiene un alcance global y puede ser reasignada dentro del mismo bloque donde fue declarada. Tanto let como const son variables cuyo scope se limita al bloque donde fueron declaradas. Let permite reasignarle una variable dentro de su scope. Const es una variable constante, cuyo valor no puede ser reasignado.

        Let se utiliza cuando se declarada una variable cuyo valor puede cambiar luego de que el código haya inicializado.

        Const es una variable que se utiliza cuando el valor que se le asigna no va a ser reasignado una vez el código a inicializado, manteniendosé constante en este.
        
        La variable var representa problemas de seguridad y de scope, al ser este global no respeta ciertas estructuras como por ejemplo las condicionales, al no limitarse al bloque donde fue declarada.


Tema 28: alcance de variables.
Pregunta 15:
 ¿Qué significa que una variable tenga “scope” o alcance?
    Que una variable tenga "scope" o alcance refiere al punto desde que la misma es accesible y puede utilizarse o editarse en el código según como es definida.
    Consigna:
        Analizar este código:
             let nombre = "Global";
             function mostrarNombre() {
             let nombre = "Local";
             console.log(nombre);
         }
            mostrarNombre();
            console.log(nombre);
    ¿Qué se muestra primero?
    ¿Qué se muestra después?
    ¿Por qué?
        Primero se muestra una variable de alcance Global, lo que quiere decir que se tiene acceso a esta en todo el archivo de JavaScript al ser declarada antes de una función. Luego se muestra una variable de alcance Local, declarada dentro de la función, por lo cuál sólo funciona en ese scope.
        Además se muestra dos veces la variable de nombre por consola, una en su scope global y otro en local. En la instancia dentro de la función, se muestra el nombre "Local" ya que la misma variable ha sido declarada en este scope y solo puede accederse a ella desde esta función. Mientras que en la segunda ocasión que se muestra el nombre por consola, se mostrará el nombre "Global", ya que este es el scope de la primera variable asignada.


Tema 29: estructuras de datos.
Pregunta 16:
 ¿Cuándo conviene usar un array y cuándo conviene usar un objeto?
    Consigna:
        Responder usando un ejemplo relacionado con un videojuego o una aplicación interactiva.
            Ejemplo:
            const inventario = ["espada", "poción", "llave"];

            const jugador = {
            nombre: "Luna",
            vida: 100,
            nivel: 3
        };
    Explicar qué representa cada estructura.




Tema 30: eventos y DOM.
Pregunta 17:
 ¿Qué es un evento en JavaScript?
    Un evento en JavaScript se refiere a cosas que ocurren dentro del navegador, sean clicks, teclas, y otros elementos que dan señales que sirven para ejecutar alguna función en específico según la acción que se realiza.


     Consigna:
    Analizar este código:
        boton.addEventListener("click", function () {
    console.log("El usuario hizo clic");
    });

    ¿Qué elemento escucha el evento?
    ¿Qué evento se está escuchando?
    ¿Qué acción se ejecuta?
    ¿Dónde podríamos aplicar esto en una página web o videojuego? 
        El elemento que se escucha en este evento es el click del usuario ingresado, el cuál, una vez es escuchado ejecuta la acción de mostrar por consola la frase "El usuario hizo click". En páginas web o videojuegos, elementos como este pueden aplicarse en instancias donde se requiera que el usuario sepa que la acción que realizó fue ejecutada, por ejemplo, en el caso de hacer click en algún artículo que se quiera guardar en alguna otra zona, se puede mostrar por consola una confirmación de que hizo click y el por qué lo hizo.

