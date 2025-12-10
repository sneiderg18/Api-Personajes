import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SimpsonApiService } from '../../services/simpsons';
import { SimpsonCharacter } from '../../Models/simpsonsmodel';

@Component({
  selector: 'app-simpsons-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simpsons-detail.html',
  styleUrls: ['./simpsons-detail.scss']
})
export class SimpsonsDetail implements OnInit {

  character: SimpsonCharacter | null = null;
  loading = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private simpsonsService: SimpsonApiService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(id)) {
      this.error = true;
      this.loading = false;
      return;
    }
    this.getCharacter(id);
  }

  getCharacter(id: number): void {
    this.loading = true;
    this.error = false;

    this.simpsonsService.getCharacters().subscribe({
      next: (data: any) => {
        // Buscar el personaje por id
        const c = (data.results || []).find((ch: any) => ch.id === id);

        if (!c) {
          this.error = true;
          this.loading = false;
          this._cdr.detectChanges();
          return;
        }

        // Mapear la URL completa de la imagen
        this.character = {
          ...c,
          portrait_path: 'https://thesimpsonsapi.com' + c.portrait_path
        };

        this.loading = false;
        this._cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando el personaje', err);
        this.error = true;
        this.loading = false;
        this._cdr.detectChanges();
      }
    });
  }

  volver(): void {
    this.router.navigate(['/simpsons']);
  }
}
