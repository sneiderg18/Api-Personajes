import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SimpsonApiService } from '../../services/simpsons';
import { SimpsonCharacter } from '../../Models/simpsonsmodel';

@Component({
  selector: 'app-simpsons-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simpsons-list.html',
  styleUrls: ['./simpsons-list.scss']
})
export class SimpsonsListComponent implements OnInit {

  characters: SimpsonCharacter[] = [];
  loading = true;
  error = false;

  constructor(
    private simpsonsService: SimpsonApiService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getCharacters();
  }

  getCharacters(): void {
    this.loading = true;
    this.error = false;
    this.characters = [];

    this.simpsonsService.getCharacters().subscribe({
      next: (data: any) => {
        // La API devuelve un objeto con 'results' que contiene el array de personajes
        if (!data || !Array.isArray(data.results)) {
          console.error('Respuesta inesperada de la API', data);
          this.error = true;
          this.loading = false;
          this._cdr.detectChanges();
          return;
        }

        // Mapear y ajustar la ruta de las imágenes
        this.characters = data.results.map((c: SimpsonCharacter) => ({
          ...c,
          portrait_path: 'https://cdn.thesimpsonsapi.com/500' + c.portrait_path
        }));

        console.log('Personajes cargados:', this.characters);

        this.loading = false;
        this._cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error cargando personajes', err);
        this.error = true;
        this.loading = false;
        this._cdr.detectChanges();
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/simpsons', id]);
  }
}
