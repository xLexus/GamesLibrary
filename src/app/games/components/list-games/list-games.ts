import { Component, inject, Inject, OnInit } from '@angular/core';
import { Container } from '../../../components/container/container';
import { Games } from '../../../interfaces/games';
import { GamesService } from '../../services/games-service/games-service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-list-games',
  imports: [CommonModule, Container],
  templateUrl: './list-games.html',
  styleUrl: './list-games.css'
})
export class ListGames implements OnInit {
  games: Games[] = []
  gamesSrv = inject(GamesService)
  ngOnInit(): void {
    this.gamesSrv.getGames().subscribe({
      next: (data) => this.games = data,
      error: (err) => console.error(err)
    })
  }
  verDetalles(event: MouseEvent, game: Games) {
    console.log('Clic en:', event.target);
    console.log('Juego:', game.title);
  }
}
