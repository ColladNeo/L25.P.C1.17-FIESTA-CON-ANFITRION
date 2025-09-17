
export default class CL_Persona {
    constructor(nombre, cantHamburguesas, cantCervezas) {
        this._nombre = nombre;
        this._cantHamburguesas = cantHamburguesas;
        this._cantCervezas = cantCervezas;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set cantHamburguesas(cantHamburguesas) {
        this._cantHamburguesas = cantHamburguesas;
    }
    get cantHamburguesas() {
        return this._cantHamburguesas;
    }
    set cantCervezas(cantCervezas) {
        this._cantCervezas = cantCervezas;
    }
    get cantCervezas() {
        return this._cantCervezas;
    }
    TotalProductos() {
        return this._cantCervezas + this._cantHamburguesas;
    }
}
