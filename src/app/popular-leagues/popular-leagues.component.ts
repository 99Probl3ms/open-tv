import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemoryService } from '../memory.service';
import { NodeType } from '../models/nodeType';

interface PopularLeague {
  id: string;
  name: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-popular-leagues',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular-leagues.component.html',
  styleUrl: './popular-leagues.component.css'
})
export class PopularLeaguesComponent {
  popularLeagues: PopularLeague[] = [
    {
      id: 'nfl',
      name: 'NFL',
      category: 'American Football',
      image: 'assets/images/leagues/nfl.png'
    },
    {
      id: 'premier-league',
      name: 'Premier League',
      category: 'Football',
      image: 'assets/images/leagues/premier-league.png'
    },
    {
      id: 'nba',
      name: 'NBA',
      category: 'Basketball',
      image: 'assets/images/leagues/nba.png'
    },
    {
      id: 'nhl',
      name: 'NHL',
      category: 'Hockey',
      image: 'assets/images/leagues/formula1.png'
    }
  ];

  constructor(private memory: MemoryService) {}

  selectLeague(league: PopularLeague) {
    // This will trigger a search for this league name
    // The home component should listen to this event
    this.memory.SetNode.next({
      id: 0,
      name: league.name,
      type: NodeType.Category,
      sourceId: undefined
    });
  }
}
