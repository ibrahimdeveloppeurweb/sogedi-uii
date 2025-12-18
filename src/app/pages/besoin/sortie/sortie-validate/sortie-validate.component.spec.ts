import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SortieValidateComponent } from './sortie-validate.component';

describe('SortieValidateComponent', () => {
  let component: SortieValidateComponent;
  let fixture: ComponentFixture<SortieValidateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortieValidateComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SortieValidateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
