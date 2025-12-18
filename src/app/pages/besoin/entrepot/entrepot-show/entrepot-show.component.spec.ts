import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrepotShowComponent } from './entrepot-show.component';

describe('EntrepotShowComponent', () => {
  let component: EntrepotShowComponent;
  let fixture: ComponentFixture<EntrepotShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntrepotShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EntrepotShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
