import CL_Persona from "./CL_Persona.js";


export default class CL_Fiesta{
    private _acumHamburguesas: number;
    private _acumCervezas: number;

    constructor(){
        this._acumHamburguesas = 0;
        this._acumCervezas = 0;
    }

    procesarFiesta(persona: CL_Persona): void{
        this._acumHamburguesas += persona.cantHamburguesas;
        this._acumCervezas += persona.cantCervezas;
    }   

    TotalHamburguesas(): number{
        return this._acumHamburguesas;
    }
    TotalCervezas(): number{
        return this._acumCervezas;
    }
}
 
