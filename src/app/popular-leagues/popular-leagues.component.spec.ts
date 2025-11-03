import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularLeaguesComponent } from './popular-leagues.component';

describe('PopularLeaguesComponent', () => {
  let component: PopularLeaguesComponent;
  let fixture: ComponentFixture<PopularLeaguesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularLeaguesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularLeaguesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
