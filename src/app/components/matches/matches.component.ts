import { Component } from '@angular/core';
import { ResultComponent } from '../result/result.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-matches',
  imports: [ResultComponent, NgFor],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent {
matchesdata : any =[
  {id :1,scoreone:2,scoretwo:3,teamone:"teamA",teamtwo:"teamB"},
  {id :2,scoreone:0,scoretwo:0,teamone:"teamC",teamtwo:"teamD"},

]
}
