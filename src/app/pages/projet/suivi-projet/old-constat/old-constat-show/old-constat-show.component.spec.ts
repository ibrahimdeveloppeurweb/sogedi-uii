import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldConstatShowComponent } from './old-constat-show.component';

describe('OldConstatShowComponent', () => {
  let component: OldConstatShowComponent;
  let fixture: ComponentFixture<OldConstatShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OldConstatShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OldConstatShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
