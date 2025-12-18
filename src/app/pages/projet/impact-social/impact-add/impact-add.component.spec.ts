import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpactAddComponent } from './impact-add.component';

describe('ImpactAddComponent', () => {
  let component: ImpactAddComponent;
  let fixture: ComponentFixture<ImpactAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImpactAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ImpactAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
