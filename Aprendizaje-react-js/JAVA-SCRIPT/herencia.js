document.write("<h3>" + "Aprendiendo sobre HERENCIA con JavaScript" + "</h3>");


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

class Deportivo extends Coche {
    constructor(marca, modelo, color, velocidad) { //Se heredan las mismas propiedades del padre, pero se pueden agregar nuevas 
        super(marca, modelo, color, velocidad);
        this.tipo = "Deportivo"; //Se agrega una nueva propiedad al hijo, que no existe en el padre
    }   
    mostrarTipo() {
        return "El tipo de coche es: " + this.tipo; //Se agrega un nuevo método al hijo, que no existe en el padre, es redundante, pero es para ejemplo y mostrar la herencia de métodos
    }   
}

var deportivo1 = new Deportivo("Ferrari", "488 GTB", "Rojo", 330); //Se crea un nuevo objeto de la clase hija, que hereda las propiedades y métodos del padre, pero también tiene sus propias propiedades y métodos
var deportivo2 = new Deportivo("Lamborghini", "Huracán", "Amarillo", 325);   //Se crea un nuevo objeto de la clase hija, que hereda las propiedades y métodos del padre, pero también tiene sus propias propiedades y métodos
document.write("<p>" + "<b>" + "El deportivo 1 es un " + "</b>" + deportivo1.marca + " " + deportivo1.modelo + "<b>" + " de color " + "</b>" + deportivo1.color + "<b> " + " tiene una velocidad de " + "</b>" + deportivo1.velocidad + " km/h" + "<b> " + " y de tipo: " + "</b>" + deportivo1.mostrarTipo() + "</p>");
document.write("<p>" + "<b>" + "El deportivo 2 es un " + "</b>" + deportivo2.marca + " " + deportivo2.modelo + "<b>" + " de color " + "</b>" + deportivo2.color + "<b> " + " tiene una velocidad de " + "</b>" + deportivo2.velocidad + " km/h" + "<b> " + " y de tipo: " + "</b>" + deportivo2.mostrarTipo() + "</p>");    