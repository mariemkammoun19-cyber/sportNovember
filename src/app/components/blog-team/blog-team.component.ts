import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-blog-team',
  imports: [],
  templateUrl: './blog-team.component.html',
  styleUrl: './blog-team.component.css'
})
export class BlogTeamComponent {
@Input() obj:any={};
}
