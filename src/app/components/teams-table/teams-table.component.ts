import { Component } from '@angular/core';
import { NgForOf } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-teams-table',
  imports: [NgFor],
  templateUrl: './teams-table.component.html',
  styleUrl: './teams-table.component.css'
})
export class TeamsTableComponent {
teamstable:any=[
  {id:1,name:"FCB",owner:"mariem",foundation:1988},
  {id:2,name:"FCB",owner:"mariem",foundation:1988},
  {id:3,name:"FCB",owner:"mariem",foundation:1988}
]
}
