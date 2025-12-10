import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Rick } from '../../services/rick';
import { RickCharacter } from '../../Models/rickmodel';

@Component({
  selector: 'app-rick-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rick-detail.html',
  styleUrls: ['./rick-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RickDetail implements OnInit {
  characterId!: string;
  character?: RickCharacter;

  constructor(
    private route: ActivatedRoute,
    private _rickService: Rick,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.characterId = params.get('id')!;
      console.log(this.characterId);

      this._rickService.getCharacterById(+this.characterId).subscribe(char => {
        this.character = char;
        console.log(this.character);
        this.cdr.markForCheck();
      });
    });
  }
}
