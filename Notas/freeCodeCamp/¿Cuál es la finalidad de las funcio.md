## **¿Cuál es la finalidad de las funciones y cómo funcionan?**



Las funciones son fragmentos de código reutilizables que realizan una tarea específica o calculan un valor. Piensa en las funciones como una máquina que recibe una entrada, realiza algunas operaciones con ella y luego produce una salida. Aquí tienes un ejemplo de cómo declarar una función:



function greet() {

&#x20; console.log("Hello, Jessica!");

}

En este ejemplo, hemos declarado una función llamada greet. Dentro de esa función, tenemos una console.logque registra el mensaje Hello, Jessica!. Si intentáramos ejecutar este código, no veríamos el mensaje aparecer en la consola. Esto se debe a que necesitamos llamar a la función.



Una llamada a una función, o invocación, es cuando realmente usamos o ejecutamos la función. Para llamar a una función, deberá hacer referencia al nombre de la función seguido de un conjunto de paréntesis:



function greet() {

&#x20; console.log("Hello, Jessica!");

}



greet(); // "Hello, Jessica!"

Ahora el mensaje Hello, Jessica!se registrará en la consola. Pero ¿qué pasa si queremos que el mensaje diga Hello, Nick!o Hello, Anna!? No queremos escribir una función nueva cada vez que saludamos a un usuario diferente. En su lugar, podemos crear una función reutilizable que utilice parámetros y argumentos de función.



Los parámetros actúan como marcadores de posición para los valores que se pasarán a la función cuando se la llame. Permiten que las funciones acepten datos de entrada y trabajen con ellos. Los argumentos son los valores reales que se pasan a la función cuando se la llama. Aquí hay una versión actualizada de la greetfunción que utiliza parámetros y argumentos:



function greet(name) {

&#x20; console.log("Hello, " + name + "!");

}



greet("Alice"); // Hello, Alice!

greet("Nick"); // Hello, Nick!

El nameparámetro sirve como argumento, mientras que las cadenas Alicey Nicksirven como argumentos. Ahora tenemos una función reutilizable que se puede usar docenas de veces en nuestro código con diferentes argumentos.



Cuando una función finaliza su ejecución, siempre devuelve un valor. Por defecto, el valor de retorno será undefined. Aquí hay un ejemplo:



function doSomething() {

&#x20; console.log("Doing something...");

}



let result = doSomething();

console.log(result); // undefined

Si necesitas que tu función devuelva un valor específico, entonces tendrás que usar la returninstrucción. Aquí tienes un ejemplo de cómo usar una returninstrucción para devolver la suma de dos valores:



function calculateSum(num1, num2) {

&#x20; return num1 + num2;

}



console.log(calculateSum(3, 4)); // 7

A menudo utilizarás esta returninstrucción, porque podrás usar ese valor que generó la función más adelante en tu código.



Hasta ahora, hemos estado trabajando con funciones con nombre, pero también se puede crear lo que se denomina una función anónima. Una función anónima es una función sin nombre que se puede asignar a una variable de esta manera:



const sum = function (num1, num2) {

&#x20; return num1 + num2;

};



console.log(sum(3, 4)); // 7

En este ejemplo, tenemos una constvariable llamada sumy le estamos asignando una función anónima que devuelve la suma de num1y num2. Luego podemos llamar sumy pasarle los números 3y 4para obtener el resultado de 7.



Las funciones admiten parámetros predeterminados, lo que permite establecer valores predeterminados para dichos parámetros. Estos valores predeterminados se utilizan si se llama a la función sin un argumento para ese parámetro. He aquí un ejemplo:



function greetings(name = "Guest") {

&#x20; console.log("Hello, " + name + "!");

}



greetings(); // Hello, Guest!

greetings("Anna"); // Hello, Anna!

En este ejemplo, si no se proporciona ningún argumento para name, se toma por defecto Guest.



En resumen, las funciones permiten escribir código reutilizable y organizado. Pueden recibir entradas (parámetros), realizar acciones y devolver salidas.

