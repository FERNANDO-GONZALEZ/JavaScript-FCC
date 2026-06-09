### **Trabajando con cadenas de texto:**



console.log("Hi there!");



const botName = "teacherBot";



const greeting = `My name is ${botName}.`;

console.log(greeting);



const subject = "JavaScript";

const topic = "strings";



const sentence = `Today, you will learn about ${topic} in ${subject}.`;

console.log(sentence);



const strLengthIntro = `Here is an example of using the length property on the word ${subject}.`;

console.log(strLengthIntro);



console.log(subject.length);



console.log(`Here is an example of using the length property on the word ${topic}.`);

console.log(topic.length);



console.log(`Here is an example of accessing the first letter in the word ${subject}.`);



console.log(subject\[0]);



console.log(`Here is an example of accessing the second letter in the word ${subject}.`);

console.log(subject\[1]);



console.log(`Here is an example of accessing the last letter in the word ${subject}.`);



const lastCharacter = subject\[subject.length - 1];

console.log(lastCharacter);



const learningIsFunSentence = "Learning is fun.";



console.log("Here are examples of finding the positions of substrings in the sentence.");



console.log(learningIsFunSentence.indexOf("Learning")); //Resultado 0



console.log(learningIsFunSentence.indexOf("fun")); // Resultado 12



console.log(learningIsFunSentence.indexOf("learning")); //Resultado -1





console.log("I hope you enjoyed learning today.");



**¿Cómo se puede comprobar si una cadena contiene una subcadena?**



let phrase = "JavaScript is awesome!";

let result = phrase.**includes**("awesome");



console.log(result);  // true



**¿Cómo se puede extraer una subcadena de una cadena?**



let message = "Hello, world!";

let greeting = message.**slice**(0, 5);



console.log(greeting);  // Hello



**Taller**



**let text = "I love JavaScript!";**

**console.log(text); // "I love JavaScript!"**

**let newText = text.replace("JavaScript", "coding");**

**console.log(newText);  // "I love coding!"**

