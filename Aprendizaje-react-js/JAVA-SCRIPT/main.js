//alert('Hola Mundo!');

var nombre = "Luis Fernando";
var edad = 61;

var concatena = "El alumno: " + nombre + " Tiene " + edad + " anos";

var datos = document.getElementById("datos");

datos.innerHTML = concatena;

datos.innerHTML = `
<h1>Esto viene desde la caja de datos</h1>
<h3>Mi nombre es: ${nombre}</h3>
<h3>Tengo: ${edad} anos</h3>
`;

//Bucles

if(edad>=62){
    datos.innerHTML += `<h4>Eres una persona muy vieja</h4>`;
} else{
    datos.innerHTML += `<h4>Eres una persona joven</h4>`;
}

for(var i = 2020; i <= 2026; i++){
    datos.innerHTML += "<h4>Estamos en el ano: "+i;
}

//Funciones

function MuestraMiNombre(nombre, edad){

var datos = document.getElementById("datos");

datos.innerHTML += `
<h1>Esto viene desde la function</h1>
<h3>Mi nombre es: ${nombre}</h3>
<h3>Tengo: ${edad} anos</h3>
`;
}

MuestraMiNombre("Luis Fernando", 61);

//PARAMETROS FUERA

function MuestraNombre(nombre,edad){
var misDatos = `<h1>Esto viene desde la function parametros fuera</h1>
<h3>Mi nombre es: ${nombre}</h3>
<h3>Tengo: ${edad} anos</h3>
`; 
return misDatos;
}

function imprimir(){
    var datos = document.getElementById("datos");
    datos.innerHTML += MuestraNombre("Luis Fernando", 61);
}

imprimir();

//ARRAY

var nombres = ['Victor','Luis','Ceney'];

document.write('<h1>Listado de nombres</h1>');
for(var i = 0; i < nombres.length ; i++){
    //datos.innerHTML += "<h4>Estamos en el ano: "+i;
    document.write(nombres[i]+ '<br/>');
}

var nombres2 = ['Victor','Luis','Ceney'];


document.write('<h1>Listado de nombres con forEach y funcion flecha</h1>');

nombres2.forEach((nombre) =>{
    document.write('<br/>' +nombre+ '<br/>');
});


