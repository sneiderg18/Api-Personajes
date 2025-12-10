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
export class SimpsonsList implements OnInit {

  characters: SimpsonCharacter[] = [];
  loading = true;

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
    this.characters = [];

    this.simpsonsService.getCharacters().subscribe({
      next: (data: any) => {
        // Solo actualizar la URL de la imagen
        this.characters = (data.results || []).map((c: SimpsonCharacter) => ({
          ...c,
          portrait_path: 'https://thesimpsonsapi.com' + c.portrait_path
        }));

        this.loading = false;
        this._cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando personajes', err);
        this.loading = false;
        this._cdr.detectChanges();
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/simpsons', id]);
  }
}
