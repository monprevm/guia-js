Pregunta 1:
 ¿Cómo calculamos el puntaje final de una partida?
    Se debe crear una variable para el puntaje final de la partida y, además, crear funciones según los elementos que hacen que aumenten los puntos que tengan un número asignado. Si se ejecuta la función, se suma el número que le fue asignado a la variable que refiere al puntaje final. Este proceso debe repetirse con cada función relacionada a la obtención de puntos hasta que finalice la partida y se pueda mostrar el resultado.

Pregunta 2:
 ¿Cómo validamos si una persona puede ingresar a un juego recomendado para mayores de 13 años?
    Para validar el ingreso de una persona a un juego recomendado para mayores de 13 años, primero se debe crear una variable denominada "edad"; en esta debe crearse un condicional If el cual ayude a identificar la edad ingresada, si esta es mayor a 13, se le permite el acceso al jugador, de lo contrario se le deniega.

Pregunta 3: 
 ¿Cómo podríamos resolver un menú simple de una aplicación o juego?
    Se utiliza un switch

Pregunta 4:
 ¿Cómo sumamos puntos obtenidos en varias rondas?
    

Pregunta 5:
 ¿Cómo mostramos todos los elementos de una lista?

Pregunta 6:
 ¿Cómo sabemos si el jugador tiene una llave?
    Se debe crear un array con el inventario del personaje y, en este mismo, una de las variables debe referirse a la llave. Si está registrado al recorrer el array que cuenta con el elemento declarado como "Llave", se le da el paso al jugador.

Pregunta 7:
 ¿Cómo hacemos una función que reciba datos, calcule algo y devuelva un resultado?
    Se utiliza una función cuya variable reciba los datos a calcular, utilizando el código "return" y agregando el cálculo de los datos a realizar se devuelven los resultados obtenidos de los datos que hayan sido entregados en primer lugar.

Pregunta 8:
 ¿Cómo representamos un jugador con varias características?
    Se utiliza un objeto donde cada característica del jugador puede conservarse sin necesariamente ser del mismo tipo, por ejemplo en el caso de tener que almacenar los datos de su vida, sus objetos, su nivel y su nombre en la misma "casilla".

Pregunta 9:
 ¿Cómo guardamos varios personajes con sus datos?
    Para guardar varios personajes con sus respectivos datos, se debe utilizar un array de objetos. En este, cada objeto representa a un personaje que almacena diferentes datos de sí mismo. El array permitirá recorrer cada uno de estos personajes.

Pregunta 10:
 ¿Cómo transformamos un array de objetos en un array más simple?
    Se utiliza en el array .map(), el cuál transforma y simplifica los objetos, recorriendo el array y creando uno nuevo en base a este.

Pregunta 11:
 ¿Cómo sumamos una propiedad de varios objetos?
    Se utiliza .reduce(), donde cada valor acumula una propiedad específica que se le haya sido asignada y, luego, estas pueden sumarse.
    

Pregunta 12:
 ¿Cómo hacemos que un botón ejecute una acción?
    Para que un botón logre ejecutar una acción se debe utilizar un evento, específicamente addEventListener, en el cuál se marque que la señal que debe oírse es el click del usuario.


EJERCICIOS TEÓRICOS:

Tema 27: declaración de variables.
Pregunta 13: 
 ¿Cuál es la diferencia entre let, const y var?
    ¿Cuándo usarías let?
    ¿Cuándo usarías const?
    ¿Por qué actualmente se recomienda evitar var?
        La declaración de variable "var" tiene un alcance global y puede ser reasignada dentro del mismo bloque donde fue declarada. Tanto let como const son variables cuyo scope se limita al bloque donde fueron declaradas. Let permite reasignarle una variable dentro de su scope. Const es una variable constante, cuyo valor no puede ser reasignado.

        Let se utiliza cuando se declarada una variable cuyo valor puede cambiar luego de que el código haya inicializado.

        Const es una variable que se utiliza cuando el valor que se le asigna no va a ser reasignado una vez el código a inicializado, manteniendosé constante en este.
        
        La variable var representa problemas de seguridad y de scope, al ser este global no respeta ciertas estructuras como por ejemplo las condicionales, al no limitarse al bloque donde fue declarada. Además, al estar obsoleta puede generar problemas en el código que pueden evitarse utilizando la variable let.


Tema 28: alcance de variables.
Pregunta 14:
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
Pregunta 15:
 ¿Cuándo conviene usar un array y cuándo conviene usar un objeto?
        Conviene usar arrays cuando las variables del mismo no tienen valores extra asignados, como elementos de un inventario. Mientras tanto, los objetos se utilizan en listas más complejas que deben guardar más de un tipo de valor.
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
    La primera estructura representa un array en el cuál se guardan variables de un solo tipo (en este caso, objetos), y solo se puede recuperar este tipo de información. La segunda estructura representa un objeto, donde cada elemento guardado posee un valor y tipo diferente (el nombre del jugador, su cantidad de vida y su nivel).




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
        El elemento que se escucha en este evento es el botón del DOM, y escucha el evento de "click" del usuario ingresado, el cuál, una vez es escuchado ejecuta la acción de mostrar por consola la frase "El usuario hizo click". En páginas web o videojuegos, elementos como este pueden aplicarse en instancias donde se requiera que el usuario sepa que la acción que realizó fue ejecutada, por ejemplo, en el caso de hacer click en algún artículo que se quiera guardar en alguna otra zona, se puede mostrar por consola una confirmación de que hizo click y el por qué lo hizo.

