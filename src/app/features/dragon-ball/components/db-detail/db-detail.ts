import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball';
import { DragonBallCharacter } from '../../Models/dbmodel';

@Component({
  selector: 'app-db-detail',
  templateUrl: './db-detail.html',
  styleUrls: ['./db-detail.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DbDetail implements OnInit {
  character!: DragonBallCharacter;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private dbService: DragonBallService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  
  this.dbService.getCharacter(id).subscribe({
    next: (data: any) => {
      // Mapear todos los campos esperados
      this.character = {
        id: data.id,
        name: data.name || 'Sin nombre',
        race: data.race || 'Desconocido',
        gender: data.gender || 'Desconocido',
        affiliation: data.affiliation || 'Desconocida',
        ki: data.ki || '0',
        maxKi: data.maxKi || '0',
        description: data.description || 'Sin descripción',
        imageUrl: data.image || 'https://via.placeholder.com/150',
        deletedAt: data.deletedAt || null
      };
      this.loading = false;
      this.cd.markForCheck();
      console.log('Personaje seleccionado:', this.character);
    },
    error: (err) => {
      console.error('Error al obtener personaje:', err);
      this.loading = false;
      this.cd.markForCheck();
    },
  });
}
}
