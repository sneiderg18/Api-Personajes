import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DragonBallCharacter } from '../Models/dbmodel';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {
  private baseUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  // Obtener todos los personajes
  getCharacters(): Observable<DragonBallCharacter[]> {
    return this.http.get<DragonBallCharacter[]>(this.baseUrl);
  }

  // Obtener un solo personaje por ID
  getCharacter(id: number): Observable<DragonBallCharacter> {
    return this.http.get<DragonBallCharacter>(`${this.baseUrl}/${id}`);
  }
}
