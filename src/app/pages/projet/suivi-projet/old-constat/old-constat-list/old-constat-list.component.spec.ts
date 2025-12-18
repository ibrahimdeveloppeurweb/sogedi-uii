import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldConstatListComponent } from './old-constat-list.component';

describe('OldConstatListComponent', () => {
  let component: OldConstatListComponent;
  let fixture: ComponentFixture<OldConstatListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OldConstatListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OldConstatListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
