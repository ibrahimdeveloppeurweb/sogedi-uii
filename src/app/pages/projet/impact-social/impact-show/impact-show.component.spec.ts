import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpactShowComponent } from './impact-show.component';

describe('ImpactShowComponent', () => {
  let component: ImpactShowComponent;
  let fixture: ComponentFixture<ImpactShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImpactShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ImpactShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
