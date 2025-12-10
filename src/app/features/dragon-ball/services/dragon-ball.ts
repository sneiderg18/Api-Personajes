import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {

  private baseUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  // Obtener lista completa
  getAllCharacters(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }

  // Obtener 1 personaje por ID
  getCharacter(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }
}
