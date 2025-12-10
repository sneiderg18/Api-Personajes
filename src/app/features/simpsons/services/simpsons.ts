import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SimpsonApiService {
  private url = 'https://thesimpsonsapi.com/api/characters';

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<any> {
    return this.http.get<any>(this.url);
  }

  getCharacterById(id: number) {
    return this.http.get<any>(`${this.url}/${id}`);
  }
}
