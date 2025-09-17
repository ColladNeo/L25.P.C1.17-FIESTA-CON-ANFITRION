import CL_Fiesta from "./CL_Fiesta.js";
import CL_Persona from "./CL_Persona.js";


let fiesta = new CL_Fiesta();
let persona1 = new CL_Persona("Anfitrion",10,30);
let persona2 = new CL_Persona("Liz",5,0);
let persona3 = new CL_Persona("Juan",0,10);
let persona4 = new CL_Persona("Carla", 5,20);
let persona5 = new CL_Persona("Luis", 10,10);

fiesta.procesarFiesta(persona1);
console.log(`${persona1.nombre} trajo ${persona1.TotalProductos()}`);
fiesta.procesarFiesta(persona2);
console.log(`${persona2.nombre} trajo ${persona2.TotalProductos()}`);
fiesta.procesarFiesta(persona3);
console.log(`${persona3.nombre} trajo ${persona3.TotalProductos()}`);
fiesta.procesarFiesta(persona4);
console.log(`${persona4.nombre} trajo ${persona4.TotalProductos()}`);
fiesta.procesarFiesta(persona5);
console.log(`${persona5.nombre} trajo ${persona5.TotalProductos()}`);

console.log(`Total hamburguesas: ${fiesta.TotalHamburguesas()} + Total cervezas: ${fiesta.TotalCervezas()}`);

alert(`${persona1.nombre} trajo ${persona1.TotalProductos()}`);
alert(`${persona2.nombre} trajo ${persona2.TotalProductos()}`);
alert(`${persona3.nombre} trajo ${persona3.TotalProductos()}`);
alert(`${persona4.nombre} trajo ${persona4.TotalProductos()}`);
alert(`${persona5.nombre} trajo ${persona5.TotalProductos()}`);
alert(`Total hamburguesas: ${fiesta.TotalHamburguesas()} y Total cervezas: ${fiesta.TotalCervezas()}`);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `${persona1.nombre} trajo ${persona1.TotalProductos()}<br>${persona2.nombre} trajo ${persona2.TotalProductos()}<br>${persona3.nombre} trajo ${persona3.TotalProductos()}<br>${persona4.nombre} trajo ${persona4.TotalProductos()}<br>${persona5.nombre} trajo ${persona5.TotalProductos()}<br><br>
    Total hamburguesas: ${fiesta.TotalHamburguesas()} y Total cervezas: ${fiesta.TotalCervezas()}`;
    }

else console.error("No se pudo encontrar el elemento con el id 'salida'.");
console.log('Salida actualizada en el elemento HTML con id "salida".');

