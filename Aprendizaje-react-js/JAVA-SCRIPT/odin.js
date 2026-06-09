// function greet() {
//     alert("Hello, Jessica!");
//   }

//   greet();

//   const calculateArea = (width, height) => {
//     const area = width * height;
//     return area;
//   };

//   alert("Es area es: " + calculateArea(5, 3)); // 15

//   const calculateArea = (width, height) => {
//     return width * height;
//   }; 

//   alert("Es area es: " + calculateArea(5, 3)); // 15

//   const calculateArea = (width, height) => width * height;

//   alert("Es area es: " + calculateArea(5, 3)); // 15

//función de enmascareamiento de correo electrónico

// // function maskEmail(email) {
//     let arroba = email.indexOf("@"); //Muestra la posición del símbolo @
// let antesArroba = email.slice(arroba - 1, arroba); //Muestra el texto antes del símbolo @
// let primeraLetra = email.slice(0, 1); //Muestra la primera letra
// let textoFinal = email.slice(arroba, email.length); //Muestra el texto con puntos suspensivos
// let largoEnmascarado = arroba -2;
// let enmascarado = "*".repeat(largoEnmascarado); //Genera el texto enmascarado con asteriscos
// let emailEnmascarado = primeraLetra + enmascarado + antesArroba + textoFinal; //Genera el email enmascarado completo
// return emailEnmascarado;

// }

// let email = "freecodecamp@example.com";


// console.log(maskEmail(email));


// function isLeapYear(year) {
//     let resto = year;
//     let resto1 = year;
//     let resto2 = year; 
//     resto %= 4;
//     resto1 %= 100;
//     resto2 %= 400;
//     if (resto == 0 && resto2 == 0 && resto1 != 0) {
//         return `${year} is a leap year. ${year} ${resto} ${resto1} ${resto2}`;
//     } else if (resto == 0 && resto2 == 0 && resto1 == 0) {
//         return `${year} is not a leap year. ${year} ${resto} ${resto1} ${resto2}`;
//     }
//     alert(year + " " + resto + " " + resto1 + " " + resto2);
// }

// let year = 2024;
// result = isLeapYear(year);  
// console.log(result);
// alert(result);


// function isLeapYear(year) {
//   if (year % 400 === 0) {
//     return true; //Divisible by 400 -> Leap Year
//   } else if(year % 100 === 0) {
//     return false; // Divisible by 100 but not 400 -> not Leap
//   } else if(year % 4 === 0) {
//     return true; //Divisible by 4 but not 100 -> Leap Year
//   } else {
//     return false;
//   }
// }
// let year = 1900
// let result = isLeapYear(year);
// if(result == true){
//     result = `${year} is a leap year.`;
// } else if (result == false){
//     result = `${year} is not a leap year.`;
// } else result = `${year} is not a leap year.`;

// console.log(result);
// alert(result);

function isLeapYear(year) {
    // years that are leap year
    if(year % 4 === 0 && year % 400 === 0 || year % 100 != 0) {
      return `${year} is a leap year.`;
    }
    else {
      return `${year} is not a leap year.`;
    }
    }
    
    let year = 2024;
    
    let result = isLeapYear(year);
    console.log(result); //logs "1900 is leap year"

    alert(result);

