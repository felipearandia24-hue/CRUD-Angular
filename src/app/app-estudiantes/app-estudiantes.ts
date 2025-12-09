import { Component, OnInit } from '@angular/core';
import { Estudiante } from '../models/estudiante.model';
import { EstudiantesService } from '../services/estudiantes';

@Component({
  selector: 'app-estudiantes',
  standalone: false,
  templateUrl: './app-estudiantes.html',
  styleUrl: './app-estudiantes.css',
})
export class AppEstudiantes implements OnInit {

  estudiantes: Estudiante[] = [];
  estudiante: Estudiante = { nombre: '', correo: '', curso: '' };

  editando = false;
  idEditando: string | null = null;
  cargando = false;

  constructor(private estudianteService: EstudiantesService) { }

  ngOnInit(): void {
    this.obtenerEstudiantes();
  }

  obtenerEstudiantes() {
    this.estudianteService.getEstudiantes().subscribe(data => {
      this.estudiantes = data;
    })
  }

  guardarEstudiante() {
    if (this.cargando) return;

    if (!this.estudiante.nombre.trim() ||
      !this.estudiante.correo.trim() ||
      !this.estudiante.curso.trim()) {
      alert('Completa todos los campos antes de guardar');
      return;
    }

    this.cargando = true;

    if (this.editando) {
      this.estudianteService.actualizarEstudiante(this.idEditando!, this.estudiante).subscribe(() => {
        this.cargando = false;
        this.resetForm();
        this.obtenerEstudiantes();
      });
    } else {
      this.estudianteService.crearEstudiante(this.estudiante).subscribe(() => {
        this.cargando = false;
        this.resetForm();
        this.obtenerEstudiantes();
      });
    }
  }


  editarEstudiante(estudiante: Estudiante) {
    if (this.cargando) return;

    this.editando = true;
    this.idEditando = estudiante._id ?? null;
    this.estudiante = { ...estudiante };
  }

  eliminarEstudiante(id: string | undefined) {
    if (!id || this.cargando) return;

    this.cargando = true;

    this.estudianteService.eliminarEstudiante(id).subscribe(() => {
      this.cargando = false;
      this.obtenerEstudiantes();
    });
  }

  resetForm() {
    this.estudiante = { nombre: '', correo: '', curso: '' };
    this.editando = false;
    this.idEditando = null;
  }

  recargarPagina() {
    window.location.href = "http://localhost:4200/";
  }
}
