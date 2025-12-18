import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldConstatAddComponent } from './old-constat-add.component';

describe('OldConstatAddComponent', () => {
  let component: OldConstatAddComponent;
  let fixture: ComponentFixture<OldConstatAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OldConstatAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OldConstatAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
