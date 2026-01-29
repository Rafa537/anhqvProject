import { Component, OnInit } from '@angular/core';
import { Vecino, VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent implements OnInit{
  listaVecino: Vecino[] = [];
  nuevoVecino: Vecino = { id: 0, nombre: '', piso: '', deuda: 0 };
  vecinoEditando: Vecino | null = null;


  constructor(private vecinoService: VecinoService) {}

  ngOnInit(): void {
    this.cargarVecinos();
  }

  cargarVecinos(): void {
    this.listaVecino = this.vecinoService.obtenerVecino();
  }

  agregarVecino(): void {
    if (this.nuevoVecino.nombre && this.nuevoVecino.piso && this.nuevoVecino.deuda) {
      this.vecinoService.anadirVecino({...this.nuevoVecino});
      this.nuevoVecino = { id: 0, nombre: '', piso: '', deuda: 0 };
      this.cargarVecinos();
    }
  }

  eliminarVecino(id: number): void {
    this.vecinoService.eliminarVecino(id);
    this.cargarVecinos();
  }

  iniciarEdicion(vecino: Vecino): void {
    this.vecinoEditando = {...vecino};
  }

  cancelarEdicion(): void {
    this.vecinoEditando = null;
  }

  actualizarVecino(): void {
    if (this.vecinoEditando) {
      this.vecinoService.actualizarVecino(this.vecinoEditando.id, this.vecinoEditando);
      this.vecinoEditando = null;
      this.cargarVecinos();
    }
  }

}
