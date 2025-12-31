import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Game {
  name: string;
  enabled: boolean;
}

interface ConfettiPiece {
  left: number;
  duration: number;
  color: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  games: Game[] = [
    { name: 'Sjoelen', enabled: true },
    { name: 'Hints', enabled: true },
    { name: 'Twister', enabled: true },
    { name: 'Yahtzee', enabled: true },
    { name: 'Bever bende', enabled: true },
    { name: 'Catan', enabled: true },
    { name: 'Party & Co', enabled: true },
    { name: 'Galgje', enabled: true },
    { name: 'Ja/Nee spel', enabled: true },
    { name: 'Poolen', enabled: true },
    { name: 'Rara wie ben ik', enabled: true },
    { name: 'Teken het maar', enabled: true },
    { name: 'Wie de beste stinkscheet kan laten', enabled: true },
    { name: 'Tv kijken', enabled: true },
    { name: 'Kwartet', enabled: true },
    { name: 'Vette muziek luisteren', enabled: true },
    { name: 'Stop dans', enabled: true },
    { name: 'Wie de beste mop heeft', enabled: true },
    { name: 'Zing wedstrijd', enabled: true },
    { name: 'Vuurwerk afsteken', enabled: true },
    { name: 'Puzzelstukje leggen', enabled: true },
    { name: 'Gamen', enabled: true }
  ];

  isSpinning = false;
  selectedGame: string | null = null;
  displayGame = '???';
  showList = false;

  confetti: ConfettiPiece[] = [];

  get enabledGames(): Game[] {
    return this.games.filter(g => g.enabled);
  }

  pickRandomGame() {
    if (this.isSpinning || this.enabledGames.length === 0) return;

    this.isSpinning = true;
    this.selectedGame = null;
    this.confetti = [];

    const pool = this.enabledGames;

    const spinInterval = setInterval(() => {
      this.displayGame =
        pool[Math.floor(Math.random() * pool.length)].name;
    }, 70);

    setTimeout(() => {
      clearInterval(spinInterval);
      const winner = pool[Math.floor(Math.random() * pool.length)];
      this.selectedGame = winner.name;
      this.displayGame = winner.name;
      this.isSpinning = false;

      this.launchConfetti();
    }, 2500);
  }

  launchConfetti() {
    this.confetti = Array.from({ length: 120 }).map(() => ({
      left: Math.random() * 100,
      duration: 3 + Math.random() * 3,
      color: `hsl(${Math.random() * 360}, 90%, 60%)`
    }));
  }

  toggleList() {
    this.showList = !this.showList;
  }
}
