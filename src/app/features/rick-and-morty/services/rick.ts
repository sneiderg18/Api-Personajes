import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RickApiResponse, RickCharacter } from '../Models/rickmodel';

@Injectable({
  providedIn: 'root'
})
export class Rick {

  private api = 'https://rickandmortyapi.com/api/character';

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<RickApiResponse> {
    return this.http.get<RickApiResponse>(this.api);
  }

  getCharacterById(id: number) {
  return this.http.get<RickCharacter>(`${this.api}/${id}`);
}

}
