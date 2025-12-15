import { Component, OnInit } from '@angular/core';
import { MascotasService } from '../services/mascotas.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.component.html',
  styleUrls: ['./mascotas.component.css']
})
export class MascotasComponent implements OnInit {

  mascotas: Mascota[] = [];

  mascota: Mascota = {
    nombre: '',
    tipo: '',
    edad: 0,
    raza: '',
    propietario: ''
  };

  editando: boolean = false;
  idEditar: string = '';

  constructor(private mascotasService: MascotasService) {}

  ngOnInit(): void {
    this.listarMascotas();
  }

  listarMascotas() {
    this.mascotasService.getMascotas().subscribe(data => {
      this.mascotas = data;
    });
  }

  guardarMascota() {
    if (this.editando) {
      this.mascotasService.actualizarMascota(this.idEditar, this.mascota)
        .subscribe(() => {
          this.cancelarEdicion();
          this.listarMascotas();
        });
    } else {
      this.mascotasService.crearMascota(this.mascota)
        .subscribe(() => {
          this.limpiarFormulario();
          this.listarMascotas();
        });
    }
  }

  editarMascota(m: Mascota) {
    this.mascota = { ...m };
    this.idEditar = m._id!;
    this.editando = true;
  }

  eliminarMascota(id: string) {
    this.mascotasService.eliminarMascota(id)
      .subscribe(() => this.listarMascotas());
  }

  cancelarEdicion() {
    this.editando = false;
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.mascota = {
      nombre: '',
      tipo: '',
      edad: 0,
      raza: '',
      propietario: ''
    };
  }
}
