import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrepotAddComponent } from './entrepot-add.component';

describe('EntrepotAddComponent', () => {
  let component: EntrepotAddComponent;
  let fixture: ComponentFixture<EntrepotAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntrepotAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EntrepotAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
