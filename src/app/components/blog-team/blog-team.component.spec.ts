import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogTeamComponent } from './blog-team.component';

describe('BlogTeamComponent', () => {
  let component: BlogTeamComponent;
  let fixture: ComponentFixture<BlogTeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogTeamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
