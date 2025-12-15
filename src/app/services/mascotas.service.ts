import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Mascota } from '../../models/mascota.model';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class MascotasService {

  private apiUrl = environment.apiBaseUrl + '/mascotas';

  constructor(private http: HttpClient) {}

  getMascotas() {
    return this.http.get<Mascota[]>(this.apiUrl);
  }

  crearMascota(mascota: Mascota) {
    return this.http.post(this.apiUrl, mascota);
  }

  actualizarMascota(id: string, mascota: Mascota) {
    const mascotaSinId = {
      nombre: mascota.nombre,
      tipo: mascota.tipo,
      edad: mascota.edad,
      raza: mascota.raza,
      propietario: mascota.propietario
    };
    return this.http.put(this.apiUrl + '/' + id, mascotaSinId);
  }

  eliminarMascota(id: string) {
    return this.http.delete(this.apiUrl + '/' + id);
  }
}
