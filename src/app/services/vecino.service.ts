import { Injectable } from '@angular/core';

export interface Vecino{
  id: number;
  nombre: string;
  piso: string;
  deuda: number;
}

@Injectable({
  providedIn: 'root'
})
export class VecinoService {
  private listaVecino: Vecino[] = [
    {id: 1, nombre: "Samuel", piso: "2ºA", deuda: 25},
    {id: 2, nombre: "Kiko", piso: "1ºA", deuda: 15},
    {id: 3, nombre: "Manuel", piso: "3ºB", deuda: 18},
    {id: 4, nombre: "Adrián", piso: "1ºC", deuda: 38}

  ];
  constructor() { }

  obtenerVecinoPorId(id: number): Vecino | undefined {
    return this.listaVecino.find(c => c.id === id);
  }

  anadirVecino(vecino: Vecino): void {
    vecino.id = this.listaVecino.length > 0
      ? Math.max(...this.listaVecino.map(c => c.id)) + 1
      : 1;
    this.listaVecino.push(vecino);
  }

  obtenerVecino(): Vecino[] {
    return this.listaVecino;
  }

  actualizarVecino(id: number, vecinoActualizado: Vecino): boolean {
    const index = this.listaVecino.findIndex(c => c.id === id);
    if (index !== -1) {
      vecinoActualizado.id = id;
      this.listaVecino[index] = vecinoActualizado;
      return true;
    }
    return false;
  }

  eliminarVecino(id: number): boolean {
    const index = this.listaVecino.findIndex(c => c.id === id);
    if (index !== -1) {
      this.listaVecino.splice(index, 1);
      return true;
    }
    return false;
  }
}
