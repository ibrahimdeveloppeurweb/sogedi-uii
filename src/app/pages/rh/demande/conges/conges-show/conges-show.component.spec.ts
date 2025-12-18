import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CongesShowComponent } from './conges-show.component';

describe('CongesShowComponent', () => {
  let component: CongesShowComponent;
  let fixture: ComponentFixture<CongesShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CongesShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CongesShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
