import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisiteShowComponent } from './visite-show.component';

describe('VisiteShowComponent', () => {
  let component: VisiteShowComponent;
  let fixture: ComponentFixture<VisiteShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VisiteShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VisiteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
