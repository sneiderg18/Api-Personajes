import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';
import { Rick } from '../../services/rick';
import { RickCharacter, RickApiResponse } from '../../Models/rickmodel';

@Component({
  selector: 'app-rick-list',
  templateUrl: './rick-list.html',
  styleUrls: ['./rick-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [NgFor]
})
export class RickList implements OnInit {

  protected characters: RickCharacter[] = [];

  constructor(
    private _rickService: Rick,
    private _cdr: ChangeDetectorRef,
    private _router: Router
  ){}

  ngOnInit() {
    this._rickService.getCharacters().subscribe({
      next: (data: RickApiResponse) => {
        this.characters = data.results;
        this._cdr.markForCheck();
      },
      error: (err) => console.error(err)
    });
  }

  trackById(index: number, item: RickCharacter) {
    return item.id;
  }

  navigateToDetail(id: number) {
    this._router.navigate(['/character', id]);
  }
}
