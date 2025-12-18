import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFraisCarburationComponent } from './note-frais-carburation.component';

describe('NoteFraisCarburationComponent', () => {
  let component: NoteFraisCarburationComponent;
  let fixture: ComponentFixture<NoteFraisCarburationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFraisCarburationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NoteFraisCarburationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
