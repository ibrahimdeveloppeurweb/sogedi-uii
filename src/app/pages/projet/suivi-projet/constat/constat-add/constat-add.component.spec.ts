import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConstatAddComponent } from './constat-add.component';

describe('ConstatAddComponent', () => {
  let component: ConstatAddComponent;
  let fixture: ComponentFixture<ConstatAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConstatAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConstatAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
