//Se crea un metodo que muestre las propiedades de u objeto(Coche)

var coche = {
    modelo: 'Mazda 323 NX',
    maxima: 500,
    antiguedad:2020,

    mostrarDatos() {
        document.write("Modelo:  " +this.modelo + " " + this.maxima + " " + this.antiguedad);
    },
    propiedad1: "Valor aleatorio"
};

document.write("<h1>"+"Antiguedad: " + coche.antiguedad +"</h1>");

coche.mostrarDatos();


class Persona {

    constructor(nombre, edad) {
        this.nombre = nombre //Propiedades
        this.edad = edad
    }

    imprimir() { // este es un método 
        document.write("<h1>" + this.nombre + " " + this.edad + "</h1>")
    }

}

const p1 = new Persona('Luis', 36) //Objetos
const p2 = new Persona('Fernando', 46)

p1.imprimir()
p2.imprimir()



