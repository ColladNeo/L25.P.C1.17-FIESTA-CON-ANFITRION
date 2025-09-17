export default class CL_Persona{
    private _nombre: string;
    private _cantHamburguesas: number;
    private _cantCervezas: number;

    constructor(nombre: string, cantHamburguesas: number, cantCervezas: number){
        this._nombre = nombre;
        this._cantHamburguesas = cantHamburguesas;
        this._cantCervezas = cantCervezas;
    }

    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get nombre(): string{
        return this._nombre;

    }
    set cantHamburguesas(cantHamburguesas: number){
        this._cantHamburguesas = cantHamburguesas;
    }

    get cantHamburguesas(): number{
        return this._cantHamburguesas;
    }

    set cantCervezas(cantCervezas: number){
        this._cantCervezas = cantCervezas;
    }
    get cantCervezas(): number{
        return this._cantCervezas;
    }

    TotalProductos(): number{
        return this._cantCervezas + this._cantHamburguesas;
    }

}