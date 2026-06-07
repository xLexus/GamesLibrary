import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Games } from '../../../interfaces/games';
@Injectable({
  providedIn: 'root'
})
export class GamesService {
  private urlGame = '/api1/games';
  http = inject(HttpClient)

  getGames(): Observable<Games[]> {
    return this.http.get<Games[]>(this.urlGame)
  }
}
