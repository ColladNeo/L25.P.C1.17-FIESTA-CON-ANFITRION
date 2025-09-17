
export default class CL_Fiesta {
    constructor() {
        this._acumHamburguesas = 0;
        this._acumCervezas = 0;
    }
    procesarFiesta(persona) {
        this._acumHamburguesas += persona.cantHamburguesas;
        this._acumCervezas += persona.cantCervezas;
    }
    TotalHamburguesas() {
        return this._acumHamburguesas;
    }
    TotalCervezas() {
        return this._acumCervezas;
    }
}
