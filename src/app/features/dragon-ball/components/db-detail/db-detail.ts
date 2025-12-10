import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DragonBallService } from '../../services/dragon-ball';

@Component({
  selector: 'app-db-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './db-detail.html',
  styleUrls: ['./db-detail.scss']
})
export class DbDetailComponent implements OnInit {

  character: any = null;
  loading: boolean = true;
  error: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private dbService: DragonBallService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Escuchar cambios en la ruta
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (isNaN(id)) {
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
        return;
      }
      this.loadCharacter(id);
    });
  }

  loadCharacter(id: number): void {
    this.loading = true;
    this.error = false;

    this.dbService.getCharacter(id).subscribe({
      next: (data) => {
        console.log('🔵 PERSONAJE RECIBIDO:', data);
        if (!data) {
          this.error = true;
          this.loading = false;
        } else {
          this.character = {
            ...data,
            imageUrl: data.image || 'https://via.placeholder.com/250'
          };
          this.loading = false;
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando personaje:', err);
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/db']);
  }
}
