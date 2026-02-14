import { Component } from '@angular/core';
import { Iplayers } from './shared/model/players';
import { CurrencyPipe } from '@angular/common';
import { cricketPlayers } from './shared/const/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  searchPlayer : string = ''
  title = 'Personal growth often comes through struggles and challenges. These encouraging quotes emphasize the importance of persistence and self-improvement, urging you to embrace the process, no matter how difficult it may seem. The motivational sayings shared here will inspire you to keep evolving, focusing on the progress you’ve made and the growth yet to come.';

  playersArr : Array<Iplayers> = cricketPlayers
}
