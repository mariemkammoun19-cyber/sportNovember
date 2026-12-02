import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-matches-table',
  imports: [NgFor],
  templateUrl: './matches-table.component.html',
  styleUrl: './matches-table.component.css'
})
export class MatchesTableComponent {
matchestab : any = [
  {id:1,scoreone:2,scoretwo:6,teamone:"team A",teamtwo:"teamB"},
  {id:2,scoreone:0,scoretwo:4,teamone:"team A",teamtwo:"teamB"},
  {id:3,scoreone:9,scoretwo:3,teamone:"team A",teamtwo:"teamB"},
];
}
