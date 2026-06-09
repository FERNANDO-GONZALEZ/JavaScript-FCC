document.write("<h3>" + "Aprendiendo sobre clases con JavaScript" + "</h3>");

class Coche {
    constructor(marca, modelo, color, velocidad) {
        this.marca = marca;
        this.modelo = modelo;
        this.color = color;
        this.velocidad = velocidad;
    }
    aumentarVelocidad() {
        this.velocidad += 10;
        return "Aumentando velocidad";
    }
    disminuirVelocidad() {
        this.velocidad -= 10;
        return "Disminuyendo velocidad";
    }   
}

var coche1 = new Coche("Toyota", "Corolla", "Rojo", 150);
var coche2 = new Coche("Honda", "Civic", "Azul", 180);
var coche3 = new Coche("Ford", "Mustang", "Negro", 250);
var coche4 = new Coche("Chevrolet", "Camaro", "Amarillo", 300); 

document.write("<p>" + "El coche 1 es un " + coche1.marca + " " + coche1.modelo + " de color " + coche1.color + " con una velocidad de " + coche1.velocidad + " km/h" + "</p>");
document.write("<p>" + "El coche 2 es un " + coche2.marca + " " + coche2.modelo + " de color " + coche2.color + " con una velocidad de " + coche2.velocidad + " km/h" + "</p>");    
document.write("<p>" + "El coche 3 es un " + coche3.marca + " " + coche3.modelo + " de color " + coche3.color + " con una velocidad de " + coche3.velocidad + " km/h" + "</p>");
document.write("<p>" + "El coche 4 es un " + coche4.marca + " " + coche4.modelo + " de color " + coche4.color + " con una velocidad de " + coche4.velocidad + " km/h" + "</p>");

coche1.aumentarVelocidad();
document.write("<p>" + "El coche 1 ahora va " + coche1.velocidad + " km/h" + "</p>");
coche2.aumentarVelocidad();
document.write("<p>" + "El coche 2 ahora va " + coche2.velocidad + " km/h" + "</p>");
coche3.aumentarVelocidad();
document.write("<p>" + "El coche 3 ahora va " + coche3.velocidad + " km/h" + "</p>");
coche4.aumentarVelocidad();
document.write("<p>" + "El coche 4 ahora va " + coche4.velocidad + " km/h" + "</p>");