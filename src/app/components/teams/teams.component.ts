import { Component } from '@angular/core';
import { BlogTeamComponent } from '../blog-team/blog-team.component';
import { NgForOf } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-teams',
  imports: [BlogTeamComponent, NgFor],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css'
})
export class TeamsComponent {
teamstable:any=[
  {id:1,name:"team A",owner:"owner 1",foundation:1988},
  {id:2,name:"team B",owner:"owner 2",foundation:1988},
  {id:3,name:"team C",owner:"owner 3",foundation:1900},
  {id:4,name:"team D",owner:"owner 4",foundation:1988}
]
}
