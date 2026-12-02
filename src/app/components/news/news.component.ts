import { Component } from '@angular/core';
import { InfoComponent } from '../info/info.component';
import { NgForOf } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-news',
  imports: [InfoComponent, NgFor],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
newstab:any=[
  {title : "title1",
    name : "creator 1",
    date : "20/09/2026",
    avatar : "images/person_1.jpg",
    photo : "images/img_1.jpg"
  },
  {title : "title2",
    name : "creator 2",
    date : "20/09/2026",
    avatar : "images/person_2.jpg",
    photo : "images/img_2.jpg"
  },
  {title : "title3",
    name : "creator 3",
    date : "20/09/2026",
    avatar : "images/person_3.jpg",
    photo : "images/img_3.jpg"
  }
]
}
