import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Estudiante } from '../models/estudiante.model';
import { environment } from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {

  private apiUrl = environment.apiBaseUrl + '/estudiantes';

  constructor(private http: HttpClient) {}

  getEstudiantes() {
    return this.http.get<Estudiante[]>(this.apiUrl);
  }

  crearEstudiante(estudiante: Estudiante) {
    return this.http.post<Estudiante>(this.apiUrl, estudiante);
  }

  actualizarEstudiante(id: string, estudiante: Estudiante) {
    const { _id, ...bodySinId } = estudiante;
    return this.http.put(`${this.apiUrl}/${id}`, bodySinId);
  }

  eliminarEstudiante(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
