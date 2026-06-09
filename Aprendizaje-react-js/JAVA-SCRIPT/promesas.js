
document.write("<h3>" + "Aprendiendo sobre promesas con JavaScript" + "</h3>");


var  saludar = new Promise((resolve, reject) => {
    setTimeout(() => {
        //let saludo = "Hola buen dia";
        saludo = null;
        if(saludo) {
            resolve(saludo);
        } else {
            reject("Error: No se pudo obtener el saludo");
        }
    }, 2000);
});

saludar.then((mensaje) => {
   document.write("<h1>" + mensaje + "</h1>");
   alert(mensaje);
}).catch((error) => {
    document.write("<h1>" + error + "</h1>");
    alert(error);   
});      

