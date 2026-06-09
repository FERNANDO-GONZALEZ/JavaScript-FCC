### Revisión de las funciones de JavaScript

Funciones de JavaScript

Las funciones son bloques de código reutilizables que realizan una tarea específica.

Las funciones se pueden definir utilizando la functionpalabra clave seguida de un nombre, una lista de parámetros y un bloque de código que realiza la tarea.

function addNumbers(x, y, z) {

&#x20; return x + y + z;

}



console.log(addNumbers(5, 3, 8)); // Output: 16

Los argumentos son los valores que se pasan a una función cuando se la llama.

Una llamada a función es el proceso de ejecutar una función en un programa especificando el nombre de la función seguido de paréntesis, incluyendo opcionalmente los argumentos dentro de los paréntesis.

Cuando una función finaliza su ejecución, siempre devuelve un valor.

Por defecto, el valor de retorno de una función es undefined.

La returnpalabra clave se utiliza para especificar el valor que debe devolver la función y finaliza la ejecución de la misma.

Los parámetros predeterminados permiten que las funciones tengan valores predefinidos que se usarán si no se proporciona un argumento al llamar a la función. Esto hace que las funciones sean más flexibles y evita errores en casos donde se omitan ciertos argumentos.

const calculateTotal = (amount, taxRate = 0.05) => {

&#x20; return amount + (amount \* taxRate);

};



console.log(calculateTotal(100)); // Output: 105

Las funciones anónimas son funciones sin nombre que se pueden asignar a variables. Al asignarlas a variables, se pueden reutilizar en cualquier lugar donde la variable sea accesible.

const multiplyNumbers = function(firstNumber, secondNumber) {

&#x20; return firstNumber \* secondNumber;

};



console.log(multiplyNumbers(4, 5)); // Output: 20

Funciones flecha

Las funciones flecha son una forma más concisa de escribir funciones en JavaScript.

const calculateArea = (length, width) => {

&#x20; const area = length \* width;

&#x20; return `The area of the rectangle is ${area} square units.`;

};



console.log(calculateArea(5, 10)); // Output: "The area of the rectangle is 50 square units."

Al definir una función flecha, no es necesario usar la functionpalabra clave.

Si utiliza un solo parámetro, puede omitir los paréntesis que rodean la lista de parámetros.

const cube = x => {

&#x20; return x \* x \* x;

};



console.log(cube(3)); // Output: 27

Si el cuerpo de la función consta de una sola expresión, puede omitir las llaves y la returnpalabra clave.

const square = number => number \* number;



console.log(square(5)); // Output: 25

Alcance en la programación

Ámbito global : Este es el ámbito más externo en JavaScript. Las variables declaradas en el ámbito global son accesibles desde cualquier parte del código y se denominan variables globales.

Ámbito local : Se refiere a las variables declaradas dentro de una función. Estas variables solo son accesibles dentro de la función donde se declaran y se denominan variables locales.

Ámbito de bloque : Un bloque es un conjunto de instrucciones encerradas entre llaves, {}como en iflas instrucciones o en los bucles.

letEl ámbito de los bloques constproporciona un control aún más preciso sobre la accesibilidad de las variables, lo que ayuda a prevenir errores y a que su código sea más predecible.

