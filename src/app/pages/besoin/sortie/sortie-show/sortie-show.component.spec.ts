import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SortieShowComponent } from './sortie-show.component';

describe('SortieShowComponent', () => {
  let component: SortieShowComponent;
  let fixture: ComponentFixture<SortieShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortieShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SortieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
