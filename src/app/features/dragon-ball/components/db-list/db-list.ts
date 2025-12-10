import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball';

@Component({
  selector: 'app-db-list',
  templateUrl: './db-list.html',
  styleUrls: ['./db-list.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DbList implements OnInit {
  characters: any[] = [];
  loading = true;

  constructor(
    private dbService: DragonBallService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dbService.getAllCharacters().subscribe({
      next: (data: any) => {
        this.characters = data.items.map((c: any) => ({
          ...c,
          imageUrl: c.image || 'https://via.placeholder.com/50'
        }));
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener personajes:', err);
        this.loading = false;
        this.cd.markForCheck();
      },
    });
  }
}
