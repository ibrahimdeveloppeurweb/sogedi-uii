import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConstatShowComponent } from './constat-show.component';

describe('ConstatShowComponent', () => {
  let component: ConstatShowComponent;
  let fixture: ComponentFixture<ConstatShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConstatShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConstatShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
