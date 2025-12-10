import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball';
import { DragonBallCharacter } from '../../Models/dbmodel';

@Component({
  selector: 'app-db-list',
  templateUrl: './db-list.html',
  styleUrls: ['./db-list.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DbList implements OnInit {
  characters: DragonBallCharacter[] = [];
  loading = true;

  constructor(
    private dbService: DragonBallService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dbService.getCharacters().subscribe({
      next: (data: any) => {
        // Tomar el array dentro de "items"
        this.characters = data.items.map((c: any) => ({
          ...c,
          imageUrl: c.image || 'https://via.placeholder.com/50'
        }));
        this.loading = false;
        this.cd.markForCheck();
        console.log('Lista de personajes:', this.characters);
      },
      error: (err) => {
        console.error('Error al obtener personajes:', err);
        this.loading = false;
        this.cd.markForCheck();
      },
    });
  }
}
